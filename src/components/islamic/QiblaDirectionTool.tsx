import React, { useState, useEffect, useRef } from 'react';
import { calculateQiblaDirection, getShortestRotation, validateCoordinates, type QiblaResult } from '../../lib/qibla';
import { useGeolocation } from '../../hooks/useGeolocation';
import { useLanguage } from '../../i18n/LanguageContext';
import { Compass, MapPin, AlertCircle, Shield, RefreshCw } from 'lucide-react';

export interface QiblaDirectionToolProps {
  externalCoords?: { lat: number; lng: number } | null;
  externalError?: string | null;
  showCardHeader?: boolean;
  className?: string;
  onReset?: () => void;
}

const QiblaDirectionTool: React.FC<QiblaDirectionToolProps> = ({
  externalCoords,
  externalError,
  showCardHeader = true,
  className = '',
  onReset,
}) => {
  const { t } = useLanguage();
  const [qiblaResult, setQiblaResult] = useState<QiblaResult | null>(null);
  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [usingCompass, setUsingCompass] = useState(false);

  const { loading: geoLoading, error: geoError, clearError, getCurrentPosition } = useGeolocation();

  // Manual entry state
  const [manualLat, setManualLat] = useState('');
  const [manualLng, setManualLng] = useState('');
  const [compassReceivedAbsolute, setCompassReceivedAbsolute] = useState(false);

  // Smooth continuous rotation refs to avoid 359° -> 0° spin-back
  const dialAngleRef = useRef(0);
  const arrowAngleRef = useRef(0);

  // Handle external coordinates update
  useEffect(() => {
    if (externalCoords) {
      try {
        const result = calculateQiblaDirection(externalCoords.lat, externalCoords.lng);
        setQiblaResult(result);
        setLocalError(null);
      } catch (err: unknown) {
        console.error('Qibla calculation error:', err);
        const errMsg = err instanceof Error ? err.message : t('islamicTools.qibla.invalidCoordinates');
        setLocalError(errMsg);
        setQiblaResult(null);
      }
    } else if (externalCoords === null && !manualLat && !manualLng) {
      setQiblaResult(null);
    }
  }, [externalCoords, manualLat, manualLng, t]);

  const requestCompassPermission = async (): Promise<boolean> => {
    if (typeof window === 'undefined') return false;

    if (!('DeviceOrientationEvent' in window)) {
      return false;
    }

    if (typeof (DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }).requestPermission === 'function') {
      try {
        const permissionState = await (DeviceOrientationEvent as unknown as { requestPermission: () => Promise<string> }).requestPermission();
        return permissionState === 'granted';
      } catch (err) {
        console.error('Error requesting compass permission:', err);
        return false;
      }
    }
    return true;
  };

  useEffect(() => {
    if (!usingCompass) {
      setCompassReceivedAbsolute(false);
      return;
    }

    const extractAbsoluteHeading = (event: DeviceOrientationEvent): number | null => {
      // iOS Safari provides true magnetic compass heading directly (0 = North, clockwise)
      const iosEvent = event as DeviceOrientationEvent & {
        webkitCompassHeading?: number;
        webkitCompassAccuracy?: number;
      };
      if (typeof iosEvent.webkitCompassHeading === 'number' && Number.isFinite(iosEvent.webkitCompassHeading)) {
        if (typeof iosEvent.webkitCompassAccuracy === 'number' && iosEvent.webkitCompassAccuracy < 0) {
          return null;
        }
        return ((iosEvent.webkitCompassHeading % 360) + 360) % 360;
      }

      // Android/Chromium: ONLY trust alpha when event.absolute === true.
      // Relative deviceorientation alpha is arbitrary and causes the arrow to point wrong!
      if (event.absolute === true && typeof event.alpha === 'number' && Number.isFinite(event.alpha)) {
        return ((360 - event.alpha) % 360 + 360) % 360;
      }

      return null;
    };

    const handleAbsoluteOrientation = (event: DeviceOrientationEvent) => {
      const heading = extractAbsoluteHeading(event);
      if (heading !== null) {
        setCompassReceivedAbsolute(true);
        setDeviceHeading(heading);
      }
    };

    const handleStandardOrientation = (event: DeviceOrientationEvent) => {
      // Ignore relative events so the Qibla needle never rotates off an arbitrary zero point
      const heading = extractAbsoluteHeading(event);
      if (heading !== null) {
        setCompassReceivedAbsolute(true);
        setDeviceHeading(heading);
      }
    };

    const hasAbsoluteEvent = 'ondeviceorientationabsolute' in window;
    if (hasAbsoluteEvent) {
      window.addEventListener('deviceorientationabsolute', handleAbsoluteOrientation as EventListener, true);
    }
    window.addEventListener('deviceorientation', handleStandardOrientation, true);

    return () => {
      if (hasAbsoluteEvent) {
        window.removeEventListener('deviceorientationabsolute', handleAbsoluteOrientation as EventListener, true);
      }
      window.removeEventListener('deviceorientation', handleStandardOrientation, true);
    };
  }, [usingCompass]);

  const handleGetLocation = async () => {
    setLocalError(null);
    clearError();
    setUsingCompass(false);

    const hasCompassPermission = await requestCompassPermission();

    getCurrentPosition(
      (coords) => {
        try {
          const result = calculateQiblaDirection(coords.latitude, coords.longitude);
          setQiblaResult(result);

          if (hasCompassPermission && 'DeviceOrientationEvent' in window) {
            setUsingCompass(true);
          }
        } catch (err: unknown) {
          console.error('Qibla calculation error:', err);
          const errMsg = err instanceof Error ? err.message : t('islamicTools.qibla.invalidCoordinates');
          setLocalError(errMsg);
        }
      }
    );
  };

  const handleManualCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setUsingCompass(false);
    clearError();

    const validation = validateCoordinates(manualLat, manualLng);
    if (!validation.isValid || validation.lat === undefined || validation.lng === undefined) {
      setLocalError(t('islamicTools.qibla.invalidCoordinates'));
      return;
    }

    setLocalError(null);
    try {
      const result = calculateQiblaDirection(validation.lat, validation.lng);
      setQiblaResult(result);
    } catch (err: unknown) {
      console.error('Qibla calculation error:', err);
      const errMsg = err instanceof Error ? err.message : t('islamicTools.qibla.invalidCoordinates');
      setLocalError(errMsg);
    }
  };

  const handleReset = () => {
    setQiblaResult(null);
    setUsingCompass(false);
    setCompassReceivedAbsolute(false);
    setDeviceHeading(null);
    dialAngleRef.current = 0;
    arrowAngleRef.current = 0;
    setManualLat('');
    setManualLng('');
    clearError();
    setLocalError(null);
    if (onReset) onReset();
  };

  const activeError = externalError || localError || (geoError ? (
    geoError.includes('denied') ? t('islamicTools.qibla.locationPermissionDenied') : t('islamicTools.qibla.unableToDetermineLocation')
  ) : null);

  const isLiveCompassActive = usingCompass && compassReceivedAbsolute && deviceHeading !== null && qiblaResult !== null;
  const targetDialRotation = isLiveCompassActive ? -deviceHeading : 0;
  const targetArrowRotation = qiblaResult
    ? (isLiveCompassActive ? (qiblaResult.bearing - deviceHeading + 360) % 360 : qiblaResult.bearing)
    : 0;

  dialAngleRef.current = getShortestRotation(dialAngleRef.current, targetDialRotation);
  arrowAngleRef.current = getShortestRotation(arrowAngleRef.current, targetArrowRotation);
  const dialRotation = dialAngleRef.current;
  const arrowRotation = arrowAngleRef.current;

  return (
    <div className={`bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm max-w-2xl mx-auto w-full ${className}`}>
      {showCardHeader && (
        <div className="text-center mb-8">
           <div className="bg-sidqly-green-deep/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Compass className="text-sidqly-green-deep w-8 h-8" />
           </div>
           <h2 className="text-2xl font-bold text-sidqly-navy mb-2">{t('islamicTools.qibla.title')}</h2>
           <p className="text-gray-500 text-sm">{t('islamicTools.qibla.subtitle')}</p>
        </div>
      )}

      {!qiblaResult && !activeError && (
        <div className="space-y-6">
           <button
             onClick={handleGetLocation}
             disabled={geoLoading}
             className="w-full flex items-center justify-center gap-2 bg-sidqly-green-deep text-white px-6 py-4 rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50 text-base"
           >
             <MapPin size={20} />
             {geoLoading ? t('islamicTools.loading') : t('islamicTools.useMyLocation')}
           </button>

           <div className="relative">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm font-medium leading-6">
                <span className="bg-white px-6 text-gray-400">{t('islamicTools.qibla.orEnterManually')}</span>
              </div>
           </div>

           <form onSubmit={handleManualCalculate} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('islamicTools.latitude')}</label>
                    <input
                      type="text"
                      value={manualLat}
                      onChange={(e) => setManualLat(e.target.value)}
                      placeholder="e.g. 31.5204"
                      className="w-full rounded-xl border-gray-200 border p-3 focus:ring-sidqly-green-emerald focus:border-sidqly-green-emerald text-sm"
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('islamicTools.longitude')}</label>
                    <input
                      type="text"
                      value={manualLng}
                      onChange={(e) => setManualLng(e.target.value)}
                      placeholder="e.g. 74.3587"
                      className="w-full rounded-xl border-gray-200 border p-3 focus:ring-sidqly-green-emerald focus:border-sidqly-green-emerald text-sm"
                    />
                 </div>
              </div>
              <button
                 type="submit"
                 className="w-full bg-sidqly-ivory text-sidqly-navy px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-all border border-gray-200 text-sm"
               >
                 {t('islamicTools.qibla.calculateDirection')}
               </button>
           </form>
        </div>
      )}

      {activeError && (
        <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm flex items-start gap-2 border border-red-100">
           <AlertCircle size={16} className="shrink-0 mt-0.5" />
           <p className="flex-1">{activeError}</p>
        </div>
      )}

      {qiblaResult && (
        <div className="text-center mt-2 space-y-6">
           <div>
             <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{t('islamicTools.qibla.qiblaBearing')}</p>
             <p className="text-xs text-gray-400">
               {t('islamicTools.latitude')}: {qiblaResult.userLat.toFixed(4)}, {t('islamicTools.longitude')}: {qiblaResult.userLng.toFixed(4)}
             </p>
           </div>

           <div className="relative w-48 h-48 mx-auto bg-sidqly-ivory rounded-full border-4 border-gray-100 flex items-center justify-center shadow-inner overflow-hidden shrink-0">
             <div
               className="absolute inset-2 border border-gray-200 rounded-full transition-transform duration-100 ease-out"
               style={{ transform: `rotate(${dialRotation}deg)` }}
             >
                <span className="absolute top-2 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-400">N</span>
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">E</span>
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-400">S</span>
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">W</span>
             </div>

             <div
                className="absolute inset-0 transition-transform duration-100 ease-out flex items-center justify-center"
                style={{ transform: `rotate(${arrowRotation}deg)` }}
             >
                <div className="absolute top-4 text-sidqly-green-deep">
                   <svg width="24" height="40" viewBox="0 0 24 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 0L24 20L12 15L0 20L12 0Z" fill="currentColor"/>
                      <rect x="10" y="15" width="4" height="25" fill="currentColor"/>
                   </svg>
                </div>
             </div>
           </div>

           <div>
             <div className="text-4xl sm:text-5xl font-extrabold text-sidqly-navy mb-1">
               {(qiblaResult.exactBearing ?? qiblaResult.bearing)}° <span className="text-lg text-gray-400 font-normal">{t('islamicTools.qibla.fromNorth')} ({qiblaResult.cardinalDirection})</span>
             </div>
             {typeof qiblaResult.distanceKm === 'number' && (
               <p className="text-xs text-gray-500 mt-1">
                 Distance to the Kaaba: <span className="font-semibold text-sidqly-navy">{qiblaResult.distanceKm.toLocaleString()} km</span> (True North great-circle bearing)
               </p>
             )}
           </div>

           {isLiveCompassActive ? (
             <p className="text-sm text-sidqly-green-emerald font-semibold">
               {t('islamicTools.qibla.liveCompassActive')}
             </p>
           ) : (
             <p className="text-xs text-gray-500 bg-gray-50 p-3 rounded-xl border border-gray-100">
               {t('islamicTools.qibla.compassUnavailable')}
             </p>
           )}

           <button
             onClick={handleReset}
             className="inline-flex items-center gap-2 text-sm font-bold text-sidqly-green-deep hover:underline mt-4 mx-auto"
           >
             <RefreshCw size={14} />
             {t('islamicTools.qibla.recalculate')}
           </button>
        </div>
      )}

      <div className="mt-8 pt-6 border-t border-gray-100 space-y-3">
         <div className="flex items-start gap-2 text-xs text-gray-500">
            <Shield size={14} className="shrink-0 mt-0.5 text-sidqly-green-soft" />
            <p>{t('islamicTools.qibla.privacyDisclaimer')}</p>
         </div>
         <div className="flex items-start gap-2 text-xs text-gray-500">
            <AlertCircle size={14} className="shrink-0 mt-0.5 text-gray-400" />
            <p>{t('islamicTools.qibla.accuracyDisclaimer')}</p>
         </div>
      </div>
    </div>
  );
};

export default QiblaDirectionTool;
