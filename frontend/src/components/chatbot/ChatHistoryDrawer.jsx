import { MessageSquare, Plus, Trash2, X } from 'lucide-react';

export default function ChatHistoryDrawer({
  isOpen,
  sessions,
  activeSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-20 flex flex-col bg-[#07070d]/95 p-4 backdrop-blur-xl">
      <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <div className="font-mono text-[10px] tracking-[0.18em] text-[#8B5CF6] uppercase">
            LOCAL MEMORY
          </div>
          <h4 className="font-display text-sm font-bold text-white">Chat History</h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onNewChat();
              onClose();
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-[#FF1744] to-[#8B5CF6] px-2.5 py-1.5 text-[11px] font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat history"
            className="rounded-lg border border-white/10 p-1.5 text-[#A1A1AA] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto">
        {sessions.map((session) => {
          const isActive = session.id === activeSessionId;
          const preview =
            session.messages.find((m) => m.role === 'user')?.content ||
            'New conversation';
          return (
            <div
              key={session.id}
              className={`flex items-center justify-between gap-2 rounded-xl border p-3 transition-colors ${
                isActive
                  ? 'border-[#FF1744]/50 bg-[#FF1744]/10'
                  : 'border-white/10 bg-[#101018]/80 hover:border-[#8B5CF6]/45'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  onSelectSession(session.id);
                  onClose();
                }}
                className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
              >
                <MessageSquare className="h-4 w-4 shrink-0 text-[#8B5CF6]" />
                <div className="min-w-0">
                  <div className="truncate text-xs font-medium text-white">{preview}</div>
                  <div className="font-mono text-[10px] text-[#A1A1AA]">
                    {session.messages.length} messages
                  </div>
                </div>
              </button>

              {sessions.length > 1 && (
                <button
                  type="button"
                  onClick={() => onDeleteSession(session.id)}
                  aria-label="Delete conversation"
                  className="rounded-md p-1 text-[#A1A1AA] hover:text-[#FF1744]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
