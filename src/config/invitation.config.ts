import coupleStrip1 from '../assets/client/couple-strip-1.jpg';
import coupleStrip2 from '../assets/client/couple-strip-2.jpg';
import coupleStrip3 from '../assets/client/couple-strip-3.jpg';
import coupleOval from '../assets/client/couple-oval.jpg';
import coupleVinyl from '../assets/client/couple-vinyl.jpg';
import venueEstate from '../assets/client/venue-estate.jpg';

export type ScheduleIconType =
  | 'ceremony'
  | 'champagne'
  | 'dinner'
  | 'toast'
  | 'dance'
  | 'cake';

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  icon: ScheduleIconType;
}

export interface DressCodeSwatch {
  label: string;
  hex: string;
}

export interface InvitationConfig {
  couple: {
    partnerOne: string;
    partnerTwo: string;
    conjunction: string;
    monogram: string;
    hostsLine: string;
  };
  event: {
    isoDateTime: string;
    timezone: string;
    shortDate: string;
    dayAndDateLabel: string;
    timeLabel: string;
  };
  gate: {
    kicker: string;
    instruction: string;
  };
  hero: {
    kicker: string;
    cardSubtitle: string;
  };
  welcome: {
    heading: string;
    message: string;
    signature: string;
  };
  countdown: {
    heading: string;
    labels: {
      days: string;
      hours: string;
      minutes: string;
    };
    completedMessage: string;
  };
  location: {
    sectionLabel: string;
    venueName: string;
    addressLines: string[];
    mapUrl: string;
    mapLinkLabel: string;
  };
  schedule: {
    heading: string;
    items: ScheduleItem[];
  };
  dressCode: {
    heading: string;
    tagLabel: string;
    note: string;
    swatches: DressCodeSwatch[];
  };
  closing: {
    heading: string;
    contactPrompt: string;
    contactValue: string;
  };
  music: {
    /**
     * Leave empty ("") to keep all music controls hidden/disabled.
     * Set to a local imported audio file or URL to reveal muted-by-default play/pause controls.
     */
    audioUrl: string;
    trackTitle: string;
  };
  images: {
    photoStrip: [string, string, string];
    laceOval: string;
    vinylLabel: string;
    venue: string;
  };
  sections: {
    showSchedule: boolean;
    showDressCode: boolean;
  };
}

/**
 * Client Invitation Configuration
 * -------------------------------
 * Customize all couple names, dates, venue details, wording, schedule items,
 * replaceable photography, optional music, and section toggles below.
 * No component files need to be modified for standard client deliveries.
 */
export const invitationConfig: InvitationConfig = {
  couple: {
    partnerOne: 'Farida Hassan',
    partnerTwo: 'Karim El-Masry',
    conjunction: '&',
    monogram: 'FK',
    hostsLine: 'Together with their families',
  },
  event: {
    isoDateTime: '2027-10-20T16:30:00',
    timezone: 'Africa/Cairo',
    shortDate: '10.20.27',
    dayAndDateLabel: 'Wednesday, 20 October',
    timeLabel: 'Four Thirty in the Afternoon',
  },
  gate: {
    kicker: 'We Are Getting Married!',
    instruction: 'Tap to open',
  },
  hero: {
    kicker: 'Please Join Us',
    cardSubtitle: 'Save the Date',
  },
  welcome: {
    heading: 'Dear Guests',
    message:
      'With full hearts and joyful anticipation, we invite you to celebrate the beginning of our lifelong journey together in the historic gardens of Cairo. Your presence among our dearest family and friends is the greatest blessing we could ever wish for.',
    signature: 'Farida & Karim',
  },
  countdown: {
    heading: 'Until We Say I Do',
    labels: {
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
    },
    completedMessage: 'Today We Celebrate',
  },
  location: {
    sectionLabel: 'Ceremony & Reception',
    venueName: 'El Manial Palace',
    addressLines: [
      '1 El-Saraya Street, El-Manial',
      'Gezirah El-Roda, Cairo, Egypt',
    ],
    mapUrl: 'https://maps.google.com/?q=Manial+Palace+Museum+El+Manial+Cairo+Egypt',
    mapLinkLabel: 'View Location',
  },
  schedule: {
    heading: 'Order of the Day',
    items: [
      {
        id: 'ceremony',
        time: '4:30 PM',
        title: 'Katb El-Ketab & Vows',
        icon: 'ceremony',
      },
      {
        id: 'reception',
        time: '6:00 PM',
        title: 'Palace Garden Welcome',
        icon: 'champagne',
      },
      {
        id: 'dinner',
        time: '7:30 PM',
        title: 'Candlelit Nile Dinner',
        icon: 'dinner',
      },
      {
        id: 'toasts',
        time: '9:00 PM',
        title: 'Zaffa & Family Toasts',
        icon: 'toast',
      },
      {
        id: 'cake',
        time: '9:45 PM',
        title: 'Cutting of the Cake',
        icon: 'cake',
      },
      {
        id: 'dancing',
        time: '10:15 PM',
        title: 'Evening Celebration',
        icon: 'dance',
      },
    ],
  },
  dressCode: {
    heading: 'Formal Black Tie',
    tagLabel: 'Dress Code',
    note:
      'We kindly invite our guests to dress in timeless evening attire inspired by deep burgundy, warm ivory, and champagne tones.',
    swatches: [
      { label: 'Oxblood', hex: '#2a060d' },
      { label: 'Burgundy', hex: '#5c1426' },
      { label: 'Champagne', hex: '#c9a87c' },
      { label: 'Pewter', hex: '#a9a39b' },
      { label: 'Ivory', hex: '#f4efe6' },
    ],
  },
  closing: {
    heading: 'With love',
    contactPrompt:
      'Should you require any venue directions or further details, please reach out to us',
    contactValue: 'farida.and.karim@example.com',
  },
  music: {
    audioUrl: '',
    trackTitle: 'Our Wedding Waltz',
  },
  images: {
    photoStrip: [coupleStrip1, coupleStrip2, coupleStrip3],
    laceOval: coupleOval,
    vinylLabel: coupleVinyl,
    venue: venueEstate,
  },
  sections: {
    showSchedule: true,
    showDressCode: false,
  },
};
