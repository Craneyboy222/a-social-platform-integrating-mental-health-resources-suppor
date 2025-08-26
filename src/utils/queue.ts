import Bull from 'bull';
import { logError } from './logging';

const queue = new Bull('task-queue', {
  redis: { host: 'localhost', port: 6379 }
});

export const addToQueue = async (taskName: string, data: any) => {
  try {
    await queue.add(taskName, data);
  } catch (error) {
    logError('Error adding to queue', error);
  }
};

export const processQueue = (taskName: string, processor: Bull.ProcessCallbackFunction<any>) => {
  queue.process(taskName, processor);
};

queue.on('failed', (job, err) => {
  logError(`Job failed: ${job.id}`, err);
});