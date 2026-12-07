import type { ScheduleItem } from '../types';

/**
Add or edit events in the schedule here. Each item requires a `date`, `time`, `eventName`, and `location`. OPTIONAL items: `addDetail` for additioanl information and `bookingUrl` for link. If it has a link, the button will be displayed for users to click.
 **/

export const schedule: ScheduleItem[] = [
      { date: 'Dec 10', time: '7:00 PM', year: '2026', eventName: 'Foundations: Winter Dance Concert', location: 'Green Level High School Auditorium', addDetail: 'Doors open at 6:30 PM', bookingUrl: "https://glhsdance.ludus.com/"},
      { date: 'Sep 24', time: '11:30 AM', year: '2026', eventName: 'Dance Team Mini Clinic', location: 'GLHS Football Field', addDetail: 'K-8 grade dancers', bookingUrl: "https://glhsdance.ludus.com/index.php?sections=payments" },
      { date: 'Dec 24', time: '12:15 PM', year: '2026', eventName: 'Cary Holiday Parade', location: 'Meet at Park' },
      { date: 'May 21', time: '7:00 PM', year: '2027', eventName: 'Spring Concert', location: 'Green Level High School Auditorium', addDetail: 'Details forthcoming' },
];
