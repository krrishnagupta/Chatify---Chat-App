import { useChatStore } from "../store/useChatStore";

import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
import ProfileHeader from "../components/ProfileHeader";
import ActiveTabSwitch from "../components/ActiveTabSwitch";
import ChatsList from "../components/ChatsList";
import ContactList from "../components/ContactList";
import ChatContainer from "../components/ChatContainer";
import NoConversationPlaceholder from "../components/NoConversationPlaceholder";

function ChatPage() {
  const { activeTab, selectedUser } = useChatStore();

  return (
    <div className="fixed inset-0 w-full h-full z-10 flex bg-neutral-950/80 backdrop-blur-3xl overflow-hidden">
      {/* LEFT SIDE */}
      <div className="w-80 md:w-96 bg-neutral-900/60 backdrop-blur-md flex flex-col border-r border-neutral-700/50 flex-shrink-0">
        {/* LOGO HEADER */}
        <div className="p-4 border-b border-neutral-700/50 flex items-center justify-center gap-2">
          <img src="/logo.png" alt="Chatify Logo" className="w-8 h-8 rounded-lg drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
          <h1 className="text-xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">Chatify</h1>
        </div>

        <ProfileHeader />
        <ActiveTabSwitch />

        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
          {activeTab === "chats" ? <ChatsList /> : <ContactList />}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex flex-col bg-neutral-950/60 backdrop-blur-sm h-full overflow-hidden">
        {selectedUser ? <ChatContainer /> : <NoConversationPlaceholder />}
      </div>
    </div>
  );
}
export default ChatPage;
