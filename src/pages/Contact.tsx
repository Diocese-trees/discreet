import DialUsForm from '../components/DialUsForm'
import { PageHead } from '../components/UI'

export default function Contact() {
  return (
    <>
      <PageHead
        n="11"
        kicker=""
        title="DIAL US."
        lede="Meeting with Master of Gray? Short, direct, no pitch decks, no attachments."
      />
      <DialUsForm />
    </>
  )
}
