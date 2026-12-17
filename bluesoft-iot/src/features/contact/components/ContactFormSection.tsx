import { ContactFormCard } from './ContactFormCard'
import { DirectContact } from './DirectContact'
import { NextSteps } from './NextSteps'

export function ContactFormSection() {
  return (
    <section className="sec" id="message">
      <div className="wrap">
        <div className="center rv">
          <span className="eyebrow">Send a Message</span>
          <h2 className="title">Start the Conversation</h2>
          <p className="lead">
            Share a few details about what you want to build. The more context you give us, the more useful our
            first reply will be.
          </p>
        </div>

        <div className="cwrap">
          <ContactFormCard />
          <aside className="side">
            <NextSteps />
            <DirectContact />
          </aside>
        </div>
      </div>
    </section>
  )
}
