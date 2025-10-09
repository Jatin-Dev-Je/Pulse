const redisService = require('../services/redis');

/**
 * Cache middleware for API responses
 * @param {number} duration - Cache TTL in seconds (default: 1 hour)
 * @returns {function} - Express middleware
 */
exports.cacheResponse = (duration = 3600) => {
  return async (req, res, next) => {
    try {
      // Skip caching for non-GET requests or if Redis is not ready
      if (req.method !== 'GET' || !redisService.isReady()) {
        return next();
      }

      // Create a cache key from the URL and any query parameters
      const cacheKey = `api:${req.originalUrl || req.url}`;
      
      // Try to get cached response
      const cachedResponse = await redisService.getCache(cacheKey);
      
      if (cachedResponse) {
        console.log(`Cache hit: ${cacheKey}`);
        return res.status(200).json({
          ...cachedResponse,
          cached: true,
        });
      }

      // If not cached, modify response object to cache the response before sending
      const originalSend = res.json;
      
      res.json = function (body) {
        // Don't cache error responses
        if (res.statusCode >= 200 && res.statusCode < 300 && body) {
          redisService.setCache(cacheKey, body, duration)
            .catch(err => console.error('Error caching response:', err));
        }
        
        // Call original send method
        return originalSend.call(this, body);
      };

      next();
    } catch (error) {
      console.error('Cache middleware error:', error);
      next(); // Continue without caching
    }
  };
};

/**
 * Clear cache by pattern
 * @param {string} pattern - Cache key pattern to clear (e.g., "api:/pdf/*")
 */
exports.clearCache = async (pattern) => {
  try {
    if (!redisService.isReady()) return;
    
    await redisService.deletePattern(pattern);
    console.log(`Cache cleared for pattern: ${pattern}`);
  } catch (error) {
    console.error('Clear cache error:', error);
  }
};