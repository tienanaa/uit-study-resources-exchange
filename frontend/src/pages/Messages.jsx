import { ChatPanel } from '../components/ChatWidget';

export default function Messages() {
  return (
    <section className="form-grid">
      <ChatPanel isExpanded />
    </section>
  );
}
