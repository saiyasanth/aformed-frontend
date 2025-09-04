import { useState, useEffect, useCallback } from 'react';
import * as urlService from '../services/urlService';

export default function useLocalUrls() {
  const [urls, setUrls] = useState(urlService.getAllMappings());

  useEffect(() => {
    function onStorage() {
      setUrls(urlService.getAllMappings());
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const refresh = useCallback(() => setUrls(urlService.getAllMappings()), []);
  const createShortLink = useCallback((payload) => {
    const mapping = urlService.createMapping(payload);
    setUrls(urlService.getAllMappings());
    return mapping;
  }, []);
  const recordClick = useCallback((shortcode, metadata) => {
    const click = urlService.recordClick(shortcode, metadata);
    setUrls(urlService.getAllMappings());
    return click;
  }, []);

  return { urls, refresh, createShortLink, recordClick, getMapping: urlService.findMapping };
}
