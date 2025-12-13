// Serverless function to fetch prices from both exchanges
export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const { symbol = 'BTC' } = req.query;
    
    // Fetch from both exchanges in parallel
    const [variationalData, lighterData] = await Promise.all([
      fetchVariational(symbol),
      fetchLighter(symbol)
    ]);

    const result = {
      symbol,
      variational: variationalData,
      lighter: lighterData,
      spread: null,
      spreadPercent: null,
      timestamp: Date.now()
    };

    // Calculate spread if both prices are available
    if (variationalData.price && lighterData.price) {
      result.spread = lighterData.price - variationalData.price;
      result.spreadPercent = ((result.spread / variationalData.price) * 100).toFixed(4);
    }

    res.status(200).json(result);
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch prices',
      message: error.message 
    });
  }
}

// Fetch Variational price
async function fetchVariational(symbol) {
  try {
    const response = await fetch('https://omni.variational.io/api/quotes/indicative', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        instrument: {
          instrument_type: 'perpetual_future',
          underlying: symbol,
          funding_interval_s: 3600,
          settlement_asset: 'USDC'
        },
        qty: '0.001'
      })
    });

    if (!response.ok) {
      throw new Error(`Variational API error: ${response.status}`);
    }

    const data = await response.json();
    
    return {
      bid: parseFloat(data.bid),
      ask: parseFloat(data.ask),
      price: parseFloat(data.mark_price),
      indexPrice: parseFloat(data.index_price)
    };
  } catch (error) {
    console.error('Variational fetch error:', error);
    return { bid: null, ask: null, price: null, indexPrice: null, error: error.message };
  }
}

// Fetch Lighter price
async function fetchLighter(symbol) {
  try {
    // Market ID mapping: BTC=1, ETH=2
    const marketId = symbol === 'BTC' ? 1 : 2;
    
    const now = Date.now();
    const response = await fetch(
      `https://mainnet.zklighter.elliot.ai/api/v1/candlesticks?market_id=${marketId}&resolution=5m&count_back=1&end_timestamp=${now}`,
      {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Lighter API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.code === 200 && data.candlesticks && data.candlesticks.length > 0) {
      const latestCandle = data.candlesticks[data.candlesticks.length - 1];
      return {
        price: latestCandle.close,
        high: latestCandle.high,
        low: latestCandle.low,
        volume: latestCandle.volume0
      };
    }
    
    throw new Error('No candlestick data available');
  } catch (error) {
    console.error('Lighter fetch error:', error);
    return { price: null, high: null, low: null, volume: null, error: error.message };
  }
}
