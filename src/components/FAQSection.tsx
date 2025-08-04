import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQSection = () => {
  const faqs = [
    {
      question: "What is TMS therapy and how does it work?",
      answer: "TMS (Transcranial Magnetic Stimulation) is an FDA-approved, non-invasive treatment that uses magnetic fields to stimulate nerve cells in the brain that control mood. During treatment, a magnetic coil is placed against your scalp near your forehead, delivering focused magnetic pulses to areas of the brain involved in depression."
    },
    {
      question: "How effective is TMS therapy for depression?",
      answer: "Clinical studies show that TMS therapy is highly effective, with response rates of 60-70% and remission rates of 30-50% for patients with treatment-resistant depression. Many patients experience significant improvement in their symptoms after a full course of treatment."
    },
    {
      question: "What are the side effects of TMS therapy?",
      answer: "TMS therapy has minimal side effects compared to medications. The most common side effects are mild headaches or scalp discomfort during or after treatment, which typically decrease over time. Unlike antidepressants, TMS doesn't cause weight gain, sexual dysfunction, or memory problems."
    },
    {
      question: "How long does TMS treatment take?",
      answer: "A typical TMS treatment course involves daily sessions, 5 days per week, for 4-6 weeks. Each session lasts approximately 20-40 minutes. You can return to normal activities immediately after each session."
    },
    {
      question: "Is TMS therapy covered by insurance?",
      answer: "Many insurance plans, including Medicare, cover TMS therapy for treatment-resistant depression. Our team will work with you to verify your coverage and help with prior authorization requirements. We also offer flexible payment options for patients."
    }
  
  ];

  return (
    <section className="py-16 px-4 bg-secondary">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get answers to common questions about TMS therapy and what to expect during your treatment journey.
          </p>
        </div>
        
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-background rounded-lg border shadow-sm"
            >
              <AccordionTrigger className="px-6 py-4 text-left hover:no-underline hover:bg-muted/50 rounded-lg">
                <span className="font-medium text-primary">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4 text-muted-foreground leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        
        {/* <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Still have questions? We're here to help.
          </p>
          <a 
            href="tel:+13613561234" 
            className="inline-flex items-center px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition-colors"
          >
            Call Us Today
          </a>
        </div> */}
      </div>
    </section>
  );
};

export default FAQSection;