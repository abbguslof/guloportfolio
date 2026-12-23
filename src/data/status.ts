/**
 * src/data/status.ts
 * ============================================================================
 * Gulo Dynamic Status & Presets Configuration
 * ----------------------------------------------------------------------------
 * Välj en aktiv profil manuellt eller låt 'auto' styra baserat på kalendern
 * i src/data/schedule.ts (tentaveckor, träningsläger osv.)!
 *
 * Choose an active profile manually or set to 'auto' to adapt dynamically
 * based on the exam & event calendar in src/data/schedule.ts!
 * ============================================================================
 */

import { getCurrentEvent, type ScheduleEvent } from './schedule';

export interface StatusProfile {
  name: string;
  badge: {
    sv: string;
    en: string;
  };
  activity: {
    sv: string;
    en: string;
  };
  focus: {
    sv: string;
    en: string;
  };
  mood: {
    sv: string;
    en: string;
  };
  homelab: {
    sv: string;
    en: string;
  };
  availability: {
    sv: string;
    en: string;
  };
}

export type PresetKey = 'regular' | 'exam' | 'camp' | 'hackathon' | 'vacation' | 'swim';

export const statusPresets: Record<PresetKey, StatusProfile> = {
  regular: {
    name: 'Regular Semester / Normal läsperiod',
    badge: {
      sv: 'Läsperiod och simning',
      en: 'Semester and swimming',
    },
    activity: {
      sv: 'Jag läser andra året på Civilingenjör Datateknik på Chalmers och är RIU-idrottare. Oftast blir det fem simpass och tre gympass i veckan.',
      en: 'Computer Science and Engineering at Chalmers, year two. RIU athlete approved by the Swedish Swimming Federation. Usually five swim sessions and three gym sessions a week.',
    },
    focus: {
      sv: 'System, nätverkssäkerhet, Linux och sprintsimning.',
      en: 'Systems, network security, Linux, and sprint swimming.',
    },
    mood: {
      sv: 'Kaffe, Neovim-genvägar och Proxmox.',
      en: 'Coffee, Neovim keybindings, and Proxmox.',
    },
    homelab: {
      sv: 'Proxmox, servrar och självhostade tjänster.',
      en: 'Proxmox, servers, and self-hosted services.',
    },
    availability: {
      sv: 'Öppen för sommarjobb 2027, praktik och examensarbete.',
      en: 'Open to summer 2027 internships, thesis work and projects.',
    },
  },

  exam: {
    name: 'Exam Week / Tentavecka',
    badge: {
      sv: 'Tentaperiod och plugg',
      en: 'Finals week and focus',
    },
    activity: {
      sv: 'Tentamensperiod på Chalmers. Repeterar teori, algoritmer och datateknik.',
      en: 'Exam period at Chalmers. Reviewing systems theory, algorithms and computing fundamentals.',
    },
    focus: {
      sv: 'Tentaplugg och problemlösning. Svarstiderna kan vara lite längre.',
      en: 'Exam preparation and problem solving. Replies may be slower than usual.',
    },
    mood: {
      sv: 'Svart kaffe, whiteboardpennor och öronproppar.',
      en: 'Black coffee, whiteboard markers, and earplugs.',
    },
    homelab: {
      sv: 'Proxmox, servrar och självhostade tjänster.',
      en: 'Proxmox, servers, and self-hosted services.',
    },
    availability: {
      sv: 'Begränsad tillgänglighet under tentaperioden.',
      en: 'Limited availability during the exam period.',
    },
  },

  camp: {
    name: 'Swim Training Camp / Träningsläger',
    badge: {
      sv: 'Träningsläger',
      en: 'Training camp',
    },
    activity: {
      sv: 'Intensivt träningsläger med Growth Objective (GO). Dubbla simpass och fokus på sprint.',
      en: 'Intensive training camp with Growth Objective (GO). Double swim sessions and sprint focus.',
    },
    focus: {
      sv: '50 m och 100 m frisim och fjäril, starter och återhämtning.',
      en: '50 m and 100 m freestyle and butterfly, starts, and recovery.',
    },
    mood: {
      sv: 'Klorlukt, havregrynsgröt och tidiga morgonpass.',
      en: 'Chlorine, oatmeal, and early morning sessions.',
    },
    homelab: {
      sv: 'Proxmox, servrar och självhostade tjänster.',
      en: 'Proxmox, servers, and self-hosted services.',
    },
    availability: {
      sv: 'Lättast att nå på kvällarna efter dagens pass.',
      en: 'Easiest to reach in the evenings after training.',
    },
  },

  swim: {
    name: 'National Championships / Svenska Mästerskapen',
    badge: {
      sv: 'Svenska mästerskapen',
      en: 'Swedish Championships',
    },
    activity: {
      sv: 'Tävlar på SM för Mölndals Allmänna Simsällskap (MASS) och Growth Objective (GO).',
      en: 'Competing at the Swedish National Championships for MASS and Growth Objective (GO).',
    },
    focus: {
      sv: 'Individuell sprint (50 m och 100 m frisim och fjäril) och lagkapper för MASS.',
      en: 'Individual sprint events (50 m and 100 m freestyle and butterfly) and relays for MASS.',
    },
    mood: {
      sv: 'Tävlingsfokus och snabba lopp.',
      en: 'Race focus and fast heats.',
    },
    homelab: {
      sv: 'Proxmox, servrar och självhostade tjänster.',
      en: 'Proxmox, servers, and self-hosted services.',
    },
    availability: {
      sv: 'Fokus på tävlingspassen. Jag svarar på mejl mellan passen.',
      en: 'Focused on race sessions. I check email between prelims and finals.',
    },
  },

  hackathon: {
    name: 'Homelab Sprint / Hackathon',
    badge: {
      sv: 'Projektsprint',
      en: 'Project sprint',
    },
    activity: {
      sv: 'Fokus på personliga infrastrukturprojekt, Linux, Proxmox och självhostade tjänster.',
      en: 'Focused on personal infrastructure projects, Linux, Proxmox and self-hosted services.',
    },
    focus: {
      sv: 'Nätverkssäkerhet, Proxmox och utvecklingsverktyg.',
      en: 'Network security, Proxmox, and developer tooling.',
    },
    mood: {
      sv: 'Lo-fi, terminalfönster och git-commits.',
      en: 'Lo-fi, terminal windows, and git commits.',
    },
    homelab: {
      sv: 'Proxmox, containrar och självhostade tjänster.',
      en: 'Proxmox, containers, and self-hosted services.',
    },
    availability: {
      sv: 'Aktiv på GitHub.',
      en: 'Active on GitHub.',
    },
  },

  vacation: {
    name: 'Vacation / Ledighet',
    badge: {
      sv: 'Ledighet',
      en: 'Vacation',
    },
    activity: {
      sv: 'Friluftsliv, klättring, vandring, cykling eller foto och video.',
      en: 'Outdoors, climbing, hiking, cycling, or photo and video.',
    },
    focus: {
      sv: 'Återhämtning, rörelse och tid utomhus.',
      en: 'Recovery, movement, and time outdoors.',
    },
    mood: {
      sv: 'Frisk luft, natur och offline.',
      en: 'Fresh air, nature, and offline.',
    },
    homelab: {
      sv: 'Proxmox, servrar och självhostade tjänster.',
      en: 'Proxmox, servers, and self-hosted services.',
    },
    availability: {
      sv: 'Svarar sporadiskt på e-post (gurra@gulo.se).',
      en: 'Checking email intermittently (gurra@gulo.se).',
    },
  },
};

/**
 * Configure your preferred status mode:
 * - 'auto' : Dynamically checks src/data/schedule.ts for matching dates (exams, camps).
 *            Falls back to 'regular' if no event is currently active.
 * - 'regular' | 'exam' | 'camp' | 'hackathon' | 'vacation' | 'swim' : Manually locks to this preset.
 */
export const activePresetMode: 'auto' | PresetKey = 'auto';

export interface ActiveStatusResult {
  user: string;
  host: string;
  location: { sv: string; en: string };
  activity: { sv: string; en: string };
  focus: { sv: string; en: string };
  mood: { sv: string; en: string };
  homelab: { sv: string; en: string };
  availability: { sv: string; en: string };
  badge: { sv: string; en: string };
  mode: string;
  isAutoScheduled: boolean;
  activeEvent: ScheduleEvent | null;
  lastUpdated: string;
}

export function getActiveStatus(targetDate: Date = new Date()): ActiveStatusResult {
  const currentEvent = activePresetMode === 'auto' ? getCurrentEvent(targetDate) : null;
  const presetKey: PresetKey = currentEvent ? currentEvent.statusPreset : (activePresetMode === 'auto' ? 'regular' : activePresetMode);
  const profile = statusPresets[presetKey] || statusPresets.regular;

  return {
    user: 'gulo',
    host: 'chalmers-station',
    location: {
      sv: 'Göteborg, Sverige',
      en: 'Gothenburg, Sweden',
    },
    activity: currentEvent ? currentEvent.description : profile.activity,
    focus: profile.focus,
    mood: profile.mood,
    homelab: profile.homelab,
    availability: profile.availability,
    badge: currentEvent ? currentEvent.badge : profile.badge,
    mode: presetKey,
    isAutoScheduled: !!currentEvent,
    activeEvent: currentEvent,
    lastUpdated: '2026-11-15',
  };
}

// Fallback constant for backwards compatibility
export const currentStatus = getActiveStatus();
