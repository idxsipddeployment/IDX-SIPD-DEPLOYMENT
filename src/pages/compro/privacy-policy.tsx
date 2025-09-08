import Layout from '@/components/compro/layout'
import Link from 'next/link'

export default function PrivacyPolicyPage() {
  return (
    <Layout>
      {/* Privacy Policy Content */}
      <section className='py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-6xl mx-auto'>
          <div className='mb-6 sm:mb-8'>
            <h2 className='plabs-display-bold-36 sm:plabs-display-bold-42 lg:plabs-display-bold-54 text-brand'>
              Privacy Policy
            </h2>
          </div>
          <div className='space-y-0'>
            {/* Compliance Section */}
            <div className='border-b border-gray-200 py-6 sm:py-8 lg:py-12'>
              <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-16'>
                <div className='lg:col-span-1'>
                  <h3 className='plabs-headline-medium-20 sm:plabs-headline-medium-24 mb-3 sm:mb-4 text-greyscale-10'>
                    Compliance with laws and regulations
                  </h3>
                </div>
                <div className='lg:col-span-2'>
                  <div className='space-y-3 sm:space-y-4 plabs-body-regular-16 sm:plabs-body-regular-18 lg:plabs-body-regular-20 text-greyscale-9'>
                    <p>
                      data.idx.co.id (hereinafter referred to as "this website") considers the proper handling of
                      personal information to be important and implements the following measures for its protection
                      based on the Act on the Protection of Personal Information and other relevant guidelines.
                    </p>
                    <p>
                      This website complies with laws, government guidelines, and other norms related to the handling of
                      personal information.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Management Section */}
            <div className='border-b border-gray-200 py-6 sm:py-8 lg:py-12'>
              <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-16'>
                <div className='lg:col-span-1'>
                  <h3 className='plabs-headline-medium-20 sm:plabs-headline-medium-24 mb-3 sm:mb-4 text-greyscale-10'>
                    Management of personal information
                  </h3>
                </div>
                <div className='lg:col-span-2'>
                  <div className='space-y-3 sm:space-y-4 plabs-body-regular-16 sm:plabs-body-regular-18 lg:plabs-body-regular-20 text-greyscale-9'>
                    <p>
                      This website implements appropriate measures to ensure the security management of information
                      systems that process personal information and to prevent the handling of personal information
                      beyond the scope necessary for achieving the intended purposes of use.
                    </p>
                    <p>
                      When outsourcing the handling of personal information to a third party, we exercise necessary and
                      appropriate supervision to ensure the safety of the personal information and clearly specify in
                      the outsourcing contract the security measures that the contractor must implement.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Restrictions Section */}
            <div className='border-b border-gray-200 py-6 sm:py-8 lg:py-12'>
              <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-16'>
                <div className='lg:col-span-1'>
                  <h3 className='plabs-headline-medium-20 sm:plabs-headline-medium-24 mb-3 sm:mb-4 text-greyscale-10'>
                    Restrictions on the Collection and Use of Personal Information
                  </h3>
                </div>
                <div className='lg:col-span-2'>
                  <div className='space-y-3 sm:space-y-4 plabs-body-regular-16 sm:plabs-body-regular-18 lg:plabs-body-regular-20 text-greyscale-9'>
                    <p>
                      This website will not provide users' personal information to any third party without the user's
                      consent.
                    </p>
                    <p>However, this does not apply in the following cases:</p>
                    <ul className='list-disc list-inside space-y-1 sm:space-y-2 ml-3 sm:ml-4 text-sm sm:text-base'>
                      <li>Responding to inquiries made to this website</li>
                      <li>Providing information about services or promotional activities</li>
                      <li>Soliciting sponsorship for promotional activities organized by the website</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Disclaimer Section */}
            <div className='py-6 sm:py-8 lg:py-12'>
              <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-16'>
                <div className='lg:col-span-1'>
                  <h3 className='plabs-headline-medium-20 sm:plabs-headline-medium-24 mb-3 sm:mb-4 text-greyscale-10'>
                    Disclaimer
                  </h3>
                </div>
                <div className='lg:col-span-2'>
                  <div className='space-y-3 sm:space-y-4 plabs-body-regular-16 sm:plabs-body-regular-18 lg:plabs-body-regular-20 text-greyscale-9'>
                    <p>
                      This website will not disclose personal information to third parties without the user's consent.
                      However, this does not apply when disclosure is required by law, such as in response to requests
                      from courts or law enforcement agencies.
                    </p>
                    <p>
                      This website respects individuals' rights regarding their personal information. If a user wishes
                      to request the disclosure, correction, deletion, or suspension of use of their personal
                      information, we will respond promptly and within a reasonable period.
                    </p>
                    <p>
                      To make such a request, please contact us through the inquiry form and clearly state the details
                      of your request.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
