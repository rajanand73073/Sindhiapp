import * as moment from 'moment';
import * as momentTimezone from 'moment-timezone';

export const getDateRanges = (day, time = undefined) => {
  let startDate, endDate;
  let previousStartDate, previousEndDate;

  switch (day) {
    case 'TODAY':
      startDate = moment().startOf('day');
      endDate = moment().endOf('day');
      previousStartDate = moment().subtract(1, 'days').startOf('day');
      previousEndDate = moment().subtract(1, 'days').endOf('day');
      break;
    case 'YESTERDAY':
      startDate = moment().subtract(1, 'days').startOf('day');
      endDate = moment().subtract(1, 'days').endOf('day');
      previousStartDate = moment().subtract(2, 'days').startOf('day');
      previousEndDate = moment().subtract(2, 'days').endOf('day');
      break;
    case '3-DAYS':
      startDate = moment().subtract(3, 'days').startOf('day');
      endDate = moment().endOf('day');
      previousStartDate = moment().subtract(6, 'days').startOf('day');
      previousEndDate = moment().subtract(3, 'days').endOf('day');
      break;
    case '7-DAYS':
      startDate = moment().subtract(7, 'days').startOf('day');
      endDate = moment().endOf('day');
      previousStartDate = moment().subtract(14, 'days').startOf('day');
      previousEndDate = moment().subtract(7, 'days').endOf('day');
      break;
    case '14-DAYS':
      startDate = moment().subtract(14, 'days').startOf('day');
      endDate = moment().endOf('day');
      previousStartDate = moment().subtract(28, 'days').startOf('day');
      previousEndDate = moment().subtract(14, 'days').endOf('day');
      break;
    case '30-DAYS':
      startDate = moment().subtract(30, 'days').startOf('day');
      endDate = moment().endOf('day');
      previousStartDate = moment().subtract(60, 'days').startOf('day');
      previousEndDate = moment().subtract(30, 'days').endOf('day');
      break;
    case 'THIS-MONTH':
      startDate = moment().startOf('month');
      endDate = moment().endOf('month');
      previousStartDate = moment().subtract(1, 'months').startOf('month');
      previousEndDate = moment().subtract(1, 'months').endOf('month');
      break;
    case 'LAST-MONTH':
      startDate = moment().subtract(1, 'months').startOf('month');
      endDate = moment().subtract(1, 'months').endOf('month');
      previousStartDate = moment().subtract(2, 'months').startOf('month');
      previousEndDate = moment().subtract(2, 'months').endOf('month');
      break;
    case 'THIS-WEEK':
      startDate = moment().startOf('week');
      endDate = moment().endOf('week');
      previousStartDate = moment().subtract(1, 'weeks').startOf('week');
      previousEndDate = moment().subtract(1, 'weeks').endOf('week');
      break;
    case 'LAST-WEEK':
      startDate = moment().subtract(1, 'weeks').startOf('week');
      endDate = moment().subtract(1, 'weeks').endOf('week');
      previousStartDate = moment().subtract(2, 'weeks').startOf('week');
      previousEndDate = moment().subtract(2, 'weeks').endOf('week');
      break;
    default:
      throw new Error('Invalid day value');
  }

  if (time === 'MORNING') {
    startDate = startDate.clone().hour(10).minute(0).second(0);
    endDate = endDate.clone().hour(14).minute(0).second(0);
    previousStartDate = previousStartDate.clone().hour(10).minute(0).second(0);
    previousEndDate = previousEndDate.clone().hour(14).minute(0).second(0);
  } else if (time === 'NIGHT') {
    startDate = startDate.clone().hour(15).minute(0).second(0);
    endDate = endDate.clone().hour(23).minute(0).second(0);
    previousStartDate = previousStartDate.clone().hour(15).minute(0).second(0);
    previousEndDate = previousEndDate.clone().hour(23).minute(0).second(0);
  }

  return {
    startDate: startDate,
    endDate: endDate,
    previousStartDate: previousStartDate,
    previousEndDate: previousEndDate,
  };
};

export const convertSecondsToTime = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  const formattedHours = String(hours).padStart(2, '0');
  const formattedMinutes = String(minutes).padStart(2, '0');
  const formattedSeconds = String(remainingSeconds).padStart(2, '0');

  return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const options: any = {
    weekday: 'short',
    month: 'short',
    day: '2-digit',
  };
  const formattedDate = date.toLocaleDateString('en-US', options);
  return formattedDate;
};

export const formatDateWithYear = (dateString) => {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  }).format(new Date(dateString));
};

export const convertLocalToUTCRange = (startDate, endDate, timezone) => {
  const startLocal = momentTimezone.tz(startDate, timezone).startOf('day');
  const endLocal = momentTimezone.tz(endDate, timezone).endOf('day');

  const startUTC = startLocal.utc().format('YYYY-MM-DD HH:mm:ss');
  const endUTC = endLocal.utc().format('YYYY-MM-DD HH:mm:ss');

  return { startDate: startUTC, endDate: endUTC };
};

export const convertUTCToLocal = (date, timezone) => {
  return momentTimezone.utc(date).tz(timezone).format('YYYY-MM-DD HH:mm:ss');
};
