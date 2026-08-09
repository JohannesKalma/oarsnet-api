import {logger} from './logger.js';

const solarEdgeApiKey = process.env.SOLAR_EDGE_API_KEY;
const solarEdgeSiteId = process.env.SOLAR_EDGE_SITE_ID;
const solarEdgeApiUrl = process.env.SOLAR_EDGE_API_URL;

export const today = async () => {
  const solarEdgeUrl = `${solarEdgeApiUrl}/${solarEdgeSiteId}/overview.json?api_key=${solarEdgeApiKey}`;
  logger.info(`Fetching data from SolarEdge API: ${solarEdgeUrl}`);
  const data = await fetch(solarEdgeUrl);
  logger.info(`Received response from SolarEdge API: ${data.status} ${data.statusText}`);
  const jsonData = await data.json();
  return jsonData;
}