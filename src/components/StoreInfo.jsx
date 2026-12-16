import React, { useId, useRef } from 'react';
import { X } from 'lucide-react';

const topics = {
  about: ['About SAJFarm', [
    ['From the farm to your kitchen', 'We raise broilers and deliver across Lagos State, Ogun State and Ibadan. Choose a live bird, a whole dressed bird or portions ready for your kitchen.'],
    ['Contact us', 'Call or WhatsApp us about availability, accessibility, delivery arrangements or a problem with an order. Have your order reference handy if you have one. Never send passwords, PINs or card details.']
  ]],
  faq: ['Frequently asked questions', [
    ['How do I choose a bird?', 'Select Order broilers, pick a weight range and choose how you want your bird prepared. For portions, choose 4, 8, 12 or 16 pieces. Check the total before adding it to your basket.'],
    ['Can I buy a coming-soon item?', 'You can request a stock alert. Joining the waitlist is free and does not reserve a product or lock in a price.'],
    ['How do I check an order?', 'Choose Track order in the footer and enter your order reference. For help with a missing reference or a delayed delivery, contact the farm.'],
    ['Can I change my delivery address?', 'Call us with your order reference as soon as possible. We need to confirm whether the van can reach the new address and whether the fee changes.']
  ]],
  delivery: ['Delivery policy', [
    ['Where we deliver', 'We serve Lagos State, Ogun State and Ibadan. If you are near the edge of a delivery route, confirm coverage by phone before ordering.'],
    ['Fees and timing', 'Choose your destination at checkout to see the delivery fee and total in naira. Confirm timing with us before ordering for an event. Traffic and road access may affect arrival estimates.'],
    ['Meeting the van', 'Provide a reachable phone number, your address and a nearby landmark the van can reach. If your street is inaccessible, arrange collection at that landmark with the driver. Contact us if you miss a delivery.']
  ]],
  returns: ['Returns & refunds', [
    ['Changing or cancelling an order', 'Call or WhatsApp us as soon as possible with your order reference. Tell us what you want to change. Custom preparation or dispatch may affect your options. Ask us to explain any proposed charge.'],
    ['Wrong, damaged or missing items', 'Check your delivery when it arrives. Contact us promptly with the order reference and a description of the problem. Photos can help if available. Please contact us before transporting a perishable item back to the farm.'],
    ['Resolving a complaint', 'Tell us whether you prefer a replacement or a refund. Contact the farm to confirm the outcome, refund amount, method and expected timing. Your statutory consumer rights remain in effect.']
  ], ['Consumer rights at the FCCPC', 'https://fccpc.gov.ng/consumers/consumer-rights-responsibilities/rights-responsibilities/']],
  terms: ['Terms & conditions', [
    ['Ordering', 'Check the weight range, preparation, quantity, address and final total before submitting. Provide accurate contact details and use an account you are authorised to access. Confirm availability and dispatch with the farm.'],
    ['Prices and payments', 'Prices are in Nigerian naira. Preparation and delivery fees are shown separately during ordering. Coming-soon products are unavailable for purchase. The online payment screens in this preview are simulations. Do not send funds or enter real card details.'],
    ['Delivery and cancellations', 'Arrange access for the delivery van or agree on a nearby meeting point. Contact us promptly for changes, cancellations or complaints. See Delivery policy and Returns & refunds for details.'],
    ['Your rights', 'Nigerian law applies. These terms do not limit your statutory rights. Contact us directly if you have a concern about an order or these terms.']
  ]],
  privacy: ['Privacy policy', [
    ['Information we use', 'SAJFarm uses your name, phone number, email, delivery address, landmark, order details and payment status to manage your account and fulfil orders. Without the necessary contact and delivery details we cannot arrange delivery.'],
    ['Stock alerts', 'If you request an alert, we use your name, phone number, region and product choice with your consent to contact you about availability. Contact us to withdraw consent at any time.'],
    ['Storage and sharing', 'This preview saves account details, including registration passwords, and orders in your browser. Use test data only. When connected, Supabase processes account, order and waitlist records. Delivery staff need contact and address details. WhatsApp processes messages you choose to send through it.'],
    ['Retention', 'Local records can remain until you clear site data. Clearing your browser does not erase remote records. Contact us about retention or deletion of account and order records, including records needed for disputes or legal obligations.'],
    ['Your choices', 'Call or WhatsApp SAJFarm to request access, correction, deletion, restriction or a copy of your information, or to object to processing. You can also complain to the Nigeria Data Protection Commission.']
  ], ['Nigeria Data Protection Commission', 'https://ndpc.gov.ng/']],
  storage: ['Cookies & site data', [
    ['What this shop stores', 'The storefront uses browser local storage to remember your basket, customer details, sign-in state and orders between visits. This data can remain after you close your browser.'],
    ['External services', 'Images and fonts can load from third parties, which receive network information such as your IP address. Opening WhatsApp takes you to a separate service with its own privacy settings.'],
    ['Managing your data', 'On a shared device, sign out and clear site data in your browser settings. This may remove your basket and locally saved orders. Save your order reference first.']
  ]]
};

export default function StoreInfo({ topic, children }) {
  const ref = useRef(null);
  const id = useId();
  const [title, sections, source] = topics[topic];
  return (
    <>
      <button type="button" aria-haspopup="dialog" className="text-left hover:text-blue-300 hover:underline underline-offset-4"
        onClick={() => ref.current.showModal()}>
        {children || title}
      </button>
      <dialog ref={ref} aria-labelledby={id} className="m-auto w-[92vw] max-w-xl max-h-[85dvh] rounded-3xl border border-slate-700 bg-slate-900 text-slate-300 backdrop:bg-black/80 overscroll-contain">
        <header className="sticky top-0 bg-slate-900 flex items-center justify-between gap-3 p-5 border-b border-slate-700">
          <h2 id={id} className="text-xl font-bold text-white">{title}</h2>
          <button type="button" aria-label="Close" className="p-2 rounded-full bg-slate-800 hover:bg-red-600" onClick={() => ref.current.close()}>
            <X size={18} />
          </button>
        </header>
        <div className="text-left p-6 space-y-5 text-sm font-normal leading-6">
          {sections.map(([heading, body]) => (
            <section key={heading}>
              <h3 className="text-white font-bold mb-1">{heading}</h3>
              <p>{body}</p>
            </section>
          ))}
          {source && <a className="block text-blue-300 underline" href={source[1]} target="_blank" rel="noopener noreferrer">{source[0]}</a>}
          <div className="flex flex-wrap gap-4 border-t border-slate-700 pt-4 text-blue-300 font-semibold">
            <a href="tel:+2348037253276">0803 725 3276</a>
            <a href="https://wa.me/2348037253276" target="_blank" rel="noopener noreferrer">WhatsApp SAJFarm</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
