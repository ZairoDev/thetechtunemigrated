import type { LegalPageData } from "@/components/site/LegalPage";

const data: LegalPageData = {
  title: "Privacy Policy",
  updated: "Applies to www.thetechtune.com",
  sections: [
    {
      body: "This privacy policy explains how we use and protect sensitive data you provide when you use www.thetechtune.com.",
    },
    {
      body: "At thetechtune.com we are committed to keeping your information protected. We may ask you to provide details that help identify you on our website, and we access that information only according to the rules below. We may update this policy from time to time — please review this page periodically so you stay informed of any changes.",
    },
    {
      heading: "Information we may collect",
      body: "Name, contact details such as email and phone number, and other information you voluntarily submit through forms or correspondence.",
    },
    {
      heading: "What we do with collected data",
      body: "We use submitted information to respond to enquiries, deliver services you request, improve our website experience, and communicate about projects or relevant offerings. We do not treat your data as a product to sell.",
    },
    {
      heading: "Security measures",
      body: "We employ suitable electronic, managerial and physical procedures to protect data from unauthorised disclosure or access. Transmission over the internet can never be fully guaranteed as secure, so you transmit information to us at your own risk. We are not responsible for the privacy practices of third-party websites that may link to or from ours. We will not lease, distribute or sell your personal data to third parties unless you permit it or the law requires it.",
    },
  ],
};

export default data;
