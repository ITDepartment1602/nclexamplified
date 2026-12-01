/** The navbar owns the "Join NCLEX Amplified" dialog; anything else opens it with this event. */
export const OPEN_ENROLL_EVENT = "narc:open-enroll";

export const openEnrollDialog = () => window.dispatchEvent(new Event(OPEN_ENROLL_EVENT));
