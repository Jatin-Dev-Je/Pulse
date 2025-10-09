const redis = require('redis');
const { promisify } = require('util');
const config = require('../config/env');

class RedisService {
  constructor() {
    this.client = null;
    this.connected = false;
    this.ready = false;
    this.get = null;
    this.set = null;
    this.del = null;
    this.keys = null;
    this.ttl = config.redis.ttl;
    this.enableCaching = config.redis.enableCaching;
    this.initialize();
  }

  async initialize() {
    try {
      // Only connect if caching is enabled
      if (!this.enableCaching) {
        console.log('Redis caching is disabled');
        return;
      }

      this.client = redis.createClient({
        url: config.redis.url,
      });

      // Set up event handlers
      this.client.on('connect', () => {
        console.log('Redis client connected');
        this.connected = true;
      });

      this.client.on('ready', () => {
        console.log('Redis client ready');
        this.ready = true;
      });

      this.client.on('error', (err) => {
        console.error('Redis error:', err);
        this.connected = false;
        this.ready = false;
      });

      this.client.on('end', () => {
        console.log('Redis connection ended');
        this.connected = false;
        this.ready = false;
      });

      // Connect to Redis
      await this.client.connect();

      // Promisify Redis commands for async/await usage
      this.get = this.client.get.bind(this.client);
      this.set = this.client.set.bind(this.client);
      this.del = this.client.del.bind(this.client);
      this.keys = this.client.keys.bind(this.client);

    } catch (error) {
      console.error('Redis initialization error:', error);
      this.connected = false;
      this.ready = false;
    }
  }

  /**
   * Store data in cache
   * @param {string} key - Cache key
   * @param {any} data - Data to store (will be JSON stringified)
   * @param {number} expiry - TTL in seconds (defaults to config value)
   */
  async setCache(key, data, expiry = this.ttl) {
    try {
      if (!this.ready || !this.enableCaching) return false;
      
      const value = JSON.stringify(data);
      await this.set(key, value, { EX: expiry });
      return true;
    } catch (error) {
      console.error('Redis setCache error:', error);
      return false;
    }
  }

  /**
   * Retrieve data from cache
   * @param {string} key - Cache key
   * @returns {any|null} - Parsed data or null if not found
   */
  async getCache(key) {
    try {
      if (!this.ready || !this.enableCaching) return null;
      
      const value = await this.get(key);
      if (!value) return null;
      
      return JSON.parse(value);
    } catch (error) {
      console.error('Redis getCache error:', error);
      return null;
    }
  }

  /**
   * Delete a cache entry
   * @param {string} key - Cache key
   */
  async deleteCache(key) {
    try {
      if (!this.ready || !this.enableCaching) return false;
      
      await this.del(key);
      return true;
    } catch (error) {
      console.error('Redis deleteCache error:', error);
      return false;
    }
  }

  /**
   * Delete multiple cache entries by pattern
   * @param {string} pattern - Key pattern to match (e.g., "user:*")
   */
  async deletePattern(pattern) {
    try {
      if (!this.ready || !this.enableCaching) return false;
      
      const keys = await this.keys(pattern);
      if (keys.length === 0) return true;
      
      await Promise.all(keys.map(key => this.del(key)));
      return true;
    } catch (error) {
      console.error('Redis deletePattern error:', error);
      return false;
    }
  }

  /**
   * Check if Redis is connected and ready
   */
  isReady() {
    return this.ready && this.connected && this.enableCaching;
  }
}

// Create singleton instance
const redisService = new RedisService();

module.exports = redisService;