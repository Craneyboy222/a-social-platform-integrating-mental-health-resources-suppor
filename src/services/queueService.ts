import Bull from 'bull';
import logger from '../utils/logger';

class QueueService {
  private jobQueue: Bull.Queue;

  constructor() {
    this.jobQueue = new Bull('jobQueue');
    this.jobQueue.process(async (job) => {
      try {
        logger.info('Processing job', job.data);
        // Add job processing logic here
      } catch (error) {
        logger.error('Failed to process job', error);
        throw error;
      }
    });
  }

  async addJob(data: any) {
    try {
      await this.jobQueue.add(data);
    } catch (error) {
      logger.error('Failed to add job to queue', error);
      throw error;
    }
  }
}

export default new QueueService();