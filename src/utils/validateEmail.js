// ---------------------------------------------------------------------------
// Email guardrails
// ---------------------------------------------------------------------------

/**
 * Known disposable / throwaway email providers.
 * Extend this list as new providers are discovered.
 */
const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com', 'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org',
  'guerrillamail.de', 'guerrillamail.info', 'guerrillamail.biz', 'guerrillamailblock.com',
  'sharklasers.com', 'spam4.me', 'trashmail.com', 'trashmail.me', 'trashmail.net',
  'trashmail.at', 'trashmail.io', 'dispostable.com', 'yopmail.com', 'yopmail.fr',
  'cool.fr.nf', 'jetable.fr.nf', 'nospam.ze.tc', 'nomail.xl.cx', 'mega.zik.dj',
  'speed.1s.fr', 'courriel.fr.nf', 'moncourrier.fr.nf', 'monemail.fr.nf',
  'monmail.fr.nf', 'tempmail.com', 'temp-mail.org', 'throwam.com', 'throwam.net',
  'maildrop.cc', 'mailnull.com', 'mailnesia.com', 'spamgourmet.com', 'spamgourmet.net',
  'spamgourmet.org', 'spamcorptastic.com', 'fakeinbox.com', 'discard.email',
  'discardmail.com', 'discardmail.de', 'spamevader.com', 'mailexpire.com',
  'wegwerfmail.de', 'wegwerfmail.net', 'wegwerfmail.org', 'spamfree24.org',
  'spamfree24.de', 'spamfree24.eu', 'spamfree24.info', 'spamfree24.net',
  'spamfree24.com', 'owlpic.com', 'binkmail.com', 'bobmail.info', 'chammy.info',
  'devnullmail.com', 'letthemeatspam.com', 'mailinater.com', 'mailinator2.com',
  'smellfear.com', 'spamherelots.com', 'spamhereplease.com', 'spamthisplease.com',
  'spamthis.co.uk', 'getairmail.com', 'junk1.tk', 'meltmail.com', 'chewiemail.com',
  'uggsrock.com', 'gettempmail.com', 'incognitomail.com', 'incognitomail.net',
  'incognitomail.org', 'inoutmail.de', 'inoutmail.eu', 'inoutmail.info', 'inoutmail.net',
  'spamwc.de', 'spamwc.ga', 'spamwc.gq', 'spamwc.ml', 'spamwc.net',
  'cfl.fr', 'filzmail.com', 'fivemail.de', 'fleckens.hu', 'frapmail.com',
  'weg-werf-email.de', 'einrot.com', 'enterto.com', 'courrieltemporaire.com',
  'lortemail.dk', 'spamgob.com',
]);

/**
 * Validates an email address against format, structural, and abuse rules.
 * Returns { valid: boolean, reason?: string }
 */
export const validateEmail = (email) => {
  if (!email) return { valid: false, reason: 'Please enter your work email.' };

  // RFC 5321 max lengths
  if (email.length > 254) return { valid: false, reason: 'Email address is too long.' };

  const atIdx = email.indexOf('@');
  const lastAt = email.lastIndexOf('@');
  if (atIdx === -1 || atIdx !== lastAt) {
    return { valid: false, reason: 'Email must contain exactly one @ symbol.' };
  }

  const local = email.slice(0, atIdx);
  const domain = email.slice(atIdx + 1);

  if (!local || !domain) return { valid: false, reason: 'Please enter a valid email address.' };
  if (local.length > 64) return { valid: false, reason: 'The part before @ is too long (max 64 chars).' };

  // No whitespace anywhere
  if (/\s/.test(email)) return { valid: false, reason: 'Email address cannot contain spaces.' };

  // Local-part structural rules
  if (local.startsWith('.') || local.endsWith('.')) {
    return { valid: false, reason: 'Email has an invalid format (leading/trailing dot before @).' };
  }
  if (/\.{2,}/.test(local)) {
    return { valid: false, reason: 'Email has an invalid format (consecutive dots).' };
  }
  // Only printable ASCII in local part
  if (/[^\x21-\x7E]/.test(local)) {
    return { valid: false, reason: 'Email contains unsupported characters.' };
  }
  // Abuse guard: more than one + tag is a red flag
  if ((local.match(/\+/g) || []).length > 1) {
    return { valid: false, reason: 'Please use your primary email address.' };
  }

  // Domain structural rules
  if (!domain.includes('.')) {
    return { valid: false, reason: 'Email domain is missing a TLD (e.g. .com).' };
  }
  if (domain.startsWith('.') || domain.endsWith('.') || domain.startsWith('-') || domain.endsWith('-')) {
    return { valid: false, reason: 'Email domain has an invalid format.' };
  }
  if (/\.{2,}/.test(domain)) {
    return { valid: false, reason: 'Email domain has an invalid format (consecutive dots).' };
  }

  const labels = domain.split('.');
  for (const label of labels) {
    if (!label || label.startsWith('-') || label.endsWith('-')) {
      return { valid: false, reason: 'Email domain has an invalid format.' };
    }
    if (!/^[a-z0-9-]+$/.test(label)) {
      return { valid: false, reason: 'Email domain contains invalid characters.' };
    }
  }

  // TLD: 2–24 alpha characters only
  const tld = labels[labels.length - 1];
  if (!/^[a-z]{2,24}$/.test(tld)) {
    return { valid: false, reason: `".${tld}" does not look like a valid domain extension.` };
  }

  // Belt-and-suspenders RFC-ish regex
  const rfcRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  if (!rfcRegex.test(email)) {
    return { valid: false, reason: 'Please enter a valid email address.' };
  }

  // Disposable domain check (exact match + subdomain variants)
  if (DISPOSABLE_DOMAINS.has(domain)) {
    return { valid: false, reason: 'Disposable email addresses are not accepted. Please use a work or personal email.' };
  }
  for (const blocked of DISPOSABLE_DOMAINS) {
    if (domain.endsWith(`.${blocked}`)) {
      return { valid: false, reason: 'Disposable email addresses are not accepted. Please use a work or personal email.' };
    }
  }

  return { valid: true };
};
