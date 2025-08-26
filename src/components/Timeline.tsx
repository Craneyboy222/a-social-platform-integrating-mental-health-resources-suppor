import React from 'react';

type TimelineEvent = {
  title: string;
  date: string;
  description: string;
};

type TimelineProps = {
  events: TimelineEvent[];
};

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="relative">
      <div className="border-l-2 border-gray-300">
        {events.map((event, index) => (
          <div key={index} className="mb-8 ml-4">
            <div className="absolute -left-1.5 mt-1.5 w-3 h-3 bg-blue-500 rounded-full"></div>
            <div className="pl-4">
              <p className="text-sm text-gray-500">{event.date}</p>
              <h4 className="text-lg font-semibold">{event.title}</h4>
              <p className="text-gray-600">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
