import profilePhoto from '../assets/images/Yash.jpeg'

/**
 * Central, replaceable site configuration.
 * Update values here – no component changes needed.
 */
export const siteConfig = {
  name: 'Yash Kumar',
  title: 'Senior Mobile Application Developer',
  location: 'Bengaluru, India',

  githubUrl: 'https://github.com/YRawani',
  linkedinUrl: 'https://www.linkedin.com/in/yash-kumar-8323b91b6',
  email: 'yashkumar5@gmail.com',
  /** Shown in the Contact section. `phoneHref` must be the E.164 form used by tel: links. */
  phone: '+91 82716 00560',
  phoneHref: 'tel:+918271600560',

  /** Place your PDF at public/resume/Yash_Kumar_CV_2026.pdf */
  resumeUrl: '/resume/Yash_Kumar_CV_2026.pdf',
  resumeFileName: 'Yash_Kumar_CV_2026.pdf',

  images: {
    /** Hero + About main portrait. Replace file src/assets/images/Yash.jpeg or change this import. */
    profile: profilePhoto,
    /** Replace by dropping a file with the same name in public/images/about/ */
    aboutWorkspace: '/images/about/workspace-placeholder.svg',
  },

  /**
   * Contact form integration point.
   * Set to a Formspree / custom endpoint URL to enable real submissions.
   * While empty, the form validates but does NOT pretend to send.
   */
  contactEndpoint: '' as string,
}
