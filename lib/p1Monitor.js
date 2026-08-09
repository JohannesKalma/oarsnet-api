import {logger} from './logger.js';

const p1Url = process.env.P1_MONITOR_API_URL

export const powergasDay = async () => {
  const p1UrlDay = `${p1Url}/api/v1/powergas/day?limit=1&json=object`;
  logger.info(`Fetching data from P1 Monitor API: ${p1UrlDay}`);
  const data = await fetch(p1UrlDay);
  logger.info(`Received response from P1 Monitor API: ${data.status} ${data.statusText}`);
  const jsonData = await data.json();
  logger.info(`Parsed JSON data from P1 Monitor API: ${JSON.stringify(jsonData)}`);

  return {'consumption_today_kwh': jsonData[0].CONSUMPTION_DELTA_KWH,
          'production_today_kwh': jsonData[0].PRODUCTION_DELTA_KWH,
          'consumption_gas_today_m3': jsonData[0].CONSUMPTION_GAS_DELTA_M3,
          'timestamp_utc': jsonData[0].TIMESTAMP_UTC,
          "timestamp_local": jsonData[0].TIMESTAMP_lOCAL
  };
}

export const powerCurrent = async () => {
  const p1UrlCurrent = `${p1Url}/api/v1/smartmeter?limit=1&json=object`;
  logger.info(`Fetching data from P1 Monitor API: ${p1UrlCurrent}`);
  const data = await fetch(p1UrlCurrent);
  logger.info(`Received response from P1 Monitor API: ${data.status} ${data.statusText}`);
  const jsonData = await data.json();
  logger.info(`Parsed JSON data from P1 Monitor API: ${JSON.stringify(jsonData)}`);

  return {'production_w': jsonData[0].PRODUCTION_W,
          'consumption_w': jsonData[0].CONSUMPTION_W, 
          'timestamp_utc': jsonData[0].TIMESTAMP_UTC,
          "timestamp_local": jsonData[0].TIMESTAMP_lOCAL
  };
}
