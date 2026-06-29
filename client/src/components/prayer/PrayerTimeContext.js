import React, { createContext, useState } from 'react';

const PrayerTimeContext = createContext();

const PrayerTimeProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  return (
    <PrayerTimeContext.Provider value={{ data, setData, loading, setLoading, error, setError }}>
      {children}
    </PrayerTimeContext.Provider>
  );
};

export { PrayerTimeContext, PrayerTimeProvider };