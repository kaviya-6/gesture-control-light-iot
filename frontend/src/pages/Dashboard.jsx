import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function Dashboard() {
  const [fingerCount, setFingerCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const THINGSPEAK_CHANNEL_ID = '3132091';
  const READ_API_KEY = 'RQHC2WBVNXEPNTHB';
  const FETCH_INTERVAL = 3000;
  const leds = [0, 1, 2, 3];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const url = `https://api.thingspeak.com/channels/${THINGSPEAK_CHANNEL_ID}/feeds.json?api_key=${READ_API_KEY}&results=1`;
        const response = await axios.get(url);
        const latest = response.data.feeds[0];
        let count = parseInt(latest.field1, 10);
        if (isNaN(count) || count < 0) count = 0;
        if (count > leds.length) count = leds.length;
        setFingerCount(count);
        setLoading(false);
      } catch (err) {
        setLoading(false);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, FETCH_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  const chartData = leds.map((i) => ({
    led: `LED ${i + 1}`,
    status: i < fingerCount ? 1 : 0,
  }));

  // --- STYLES ---
  const styles = {
    page: {
      minHeight: '100vh',
      background: '#f6f5fa',
      paddingTop: '120px',
      color: '#222',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      margin: '18px 0 32px',
      color: '#3084e3',
    },
    ledGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, minmax(120px, 1fr))',
      gap: '24px',
      marginBottom: '32px',
    },
    ledCard: (isOn) => ({
      background: isOn ? '#e7f5e7' : '#eceef0',
      borderRadius: '18px',
      boxShadow: '0 2px 10px rgba(80,120,120,0.08)',
      padding: '18px 0',
      textAlign: 'center',
      border: isOn ? '2px solid #72ce85' : '2px solid #bbb',
      color: isOn ? '#233b24' : '#888',
      transition: 'box-shadow 0.15s, transform 0.15s',
    }),
    ledIndicator: (isOn) => ({
      display: 'inline-block',
      borderRadius: '50%',
      width: '44px',
      height: '44px',
      lineHeight: '44px',
      fontSize: '1.15rem',
      fontWeight: 'bold',
      background: isOn ? '#72ce85' : '#bbb',
      color: isOn ? '#233b24' : '#666',
      marginBottom: '10px',
      boxShadow: isOn
        ? '0 0 8px rgba(80,180,80,0.10)'
        : '0 0 8px rgba(160,160,160,0.07)',
      transition: 'background 0.2s',
    }),
    indicatorText: (isOn) => ({
      fontSize: '1rem',
      fontWeight: 600,
      letterSpacing: '1px',
      margin: '7px 0 0',
      color: isOn ? '#2fa85a' : '#888',
      transition: 'color 0.2s',
    }),
    infoCard: {
      background: '#fff',
      borderRadius: '14px',
      boxShadow: '0 3px 15px rgba(60,120,200,0.12)',
      padding: '24px 26px',
      maxWidth: '300px',
      marginBottom: '36px',
      borderLeft: '6px solid #3084e3',
      textAlign: 'left',
    },
    infoTitle: {
      fontSize: '18px',
      color: '#3084e3',
      marginBottom: '10px',
      fontWeight: '700',
    },
    infoLabel: {
      color: '#555',
      fontWeight: 600,
    },
    graphSection: {
      background: '#fff',
      padding: '32px',
      borderRadius: '16px',
      boxShadow: '0 2px 15px rgba(100,100,130,0.10)',
      width: '100%',
      maxWidth: '900px',
      marginBottom: '36px',
    },
    graphTitle: {
      fontWeight: 'bold',
      fontSize: '1.3rem',
      color: '#3084e3',
      textAlign: 'center',
      marginBottom: '20px',
    },
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>
        Light Control Dashboard 💡
      </h1>

      {loading ? (
        <p style={{ color: '#666', fontSize: '1.15rem' }}>
          Loading latest data...
        </p>
      ) : (
        <>
          {/* LED Cards */}
          <div style={styles.ledGrid}>
            {leds.map((i) => {
              const isOn = i < fingerCount;
              return (
                <div key={i} style={styles.ledCard(isOn)}>
                  <div style={styles.ledIndicator(isOn)}>
                    LED {i + 1}
                  </div>
                  <div style={styles.indicatorText(isOn)}>
                    {isOn ? 'ON' : 'OFF'}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Real-time Info Card */}
          <div style={styles.infoCard}>
            <div style={styles.infoTitle}>Real-time Info</div>
            <div style={{ marginBottom: '10px' }}>
              <span style={styles.infoLabel}>Channel ID:</span>{' '}
              <span>{THINGSPEAK_CHANNEL_ID}</span>
            </div>
            <div>
              <span style={styles.infoLabel}>Last Updated:</span>{' '}
              <span>{new Date().toLocaleTimeString()}</span>
            </div>
          </div>

          {/* Bar Graph Section */}
          <div style={styles.graphSection}>
            <h3 style={styles.graphTitle}>LED ON/OFF Status Graph</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="led" />
                <YAxis
                  ticks={[0, 1]}
                  domain={[0, 1]}
                  tickFormatter={(value) => (value === 1 ? 'ON' : 'OFF')}
                />
                <Tooltip
                  formatter={(value) => (value === 1 ? 'ON' : 'OFF')}
                  labelStyle={{ color: '#7c3aed' }}
                />
                <Bar dataKey="status" fill="#7c3aed" barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}
