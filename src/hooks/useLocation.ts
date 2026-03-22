/**
 * useLocation hook — Gets and watches driver's current location
 */
import { useState, useEffect } from 'react';
import { Location } from '../types';

export const useLocation = () => {
  const [location, setLocation] = useState<Location | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: Request location permissions
    // TODO: Watch position with Geolocation API or react-native-geolocation-service
    setIsLoading(false);
  }, []);

  return { location, error, isLoading };
};
