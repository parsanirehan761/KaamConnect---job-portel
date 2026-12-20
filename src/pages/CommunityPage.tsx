import React, { useMemo, useState } from 'react';
import { ArrowUp, MessageCircle, Plus, Send } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { Modal } from '../components/common/UIPrimitives';
import type { CommunityPost } from '../types';

const TOPICS: Array<'All' | CommunityPost['topic']> = [
  'All',
  'Interview Prep',
  'Salary & Offers',
  'Resume Reviews',
  'Career Switch',
];

export const CommunityPage: React.FC = () => {
  const { communityPosts, createCommunityPost, toggleUpvotePost, addCommentToPost } =
    usePortal();

  const [selectedTopic, setSelectedTopic] = useState<'All' | CommunityPost['topic']>('All');
  const [composeOpen, setComposeOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState<CommunityPost['topic']>('Interview Prep');
  const [body, setBody] = useState('');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  const visiblePosts = useMemo(() => {
    return selectedTopic === 'All'
      ? communityPosts
      : communityPosts.filter((p) => p.topic === selectedTopic);
  }, [communityPosts, selectedTopic]);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 5 || body.trim().length < 15) return;
    createCommunityPost({ title, body, topic });
    setTitle('');
    setBody('');
    setComposeOpen(false);
  };

  return (
    <div className="animate-kc-fade">
      <section className="bg-[#151515] text-white py-10 border-b border-white/10">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold">
              KaamConnect Community
            </h1>
            <p className="text-sm text-white/70 mt-2 max-w-xl">
              Candid discussions on system design loops, transparent offer benchmarks, resume
              critiques, and career transitions across India.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setComposeOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8CCFF0] text-[#151515] text-xs font-bold hover:bg-white transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" /> Start Discussion
          </button>
        </div>
      </section>

      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-2 mb-6">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setSelectedTopic(t)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                selectedTopic === t
                  ? 'bg-[#151515] text-white border-[#151515]'
                  : 'bg-white text-[#151515] border-[#E5E5E2] hover:border-[#30406B]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {visiblePosts.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E5DDF7] text-[#151515] font-bold">
                      {post.topic}
                    </span>
                    <span className="font-semibold text-[#151515]">{post.authorName}</span>
                    <span className="text-[#777777]">• {post.authorRole}</span>
                    <span className="text-[#777777]">• {post.createdAt}</span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#151515] mt-2">
                    {post.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => toggleUpvotePost(post.id)}
                  className={`flex flex-col items-center px-3 py-1.5 rounded-2xl border text-xs font-bold transition-colors shrink-0 ${
                    post.upvotedByMe
                      ? 'bg-[#F1843B] text-white border-[#F1843B]'
                      : 'bg-[#F8F8F6] text-[#151515] border-[#E5E5E2] hover:border-[#151515]'
                  }`}
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span className="tabular-nums">{post.upvotes}</span>
                </button>
              </div>

              <p className="text-sm text-[#151515]/85 leading-relaxed">{post.body}</p>

              {/* Comments */}
              <div className="pt-3 border-t border-[#E5E5E2] space-y-3">
                <div className="text-xs font-semibold text-[#777777] flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5" />
                  {post.comments.length} {post.comments.length === 1 ? 'Reply' : 'Replies'}
                </div>

                {post.comments.map((c) => (
                  <div
                    key={c.id}
                    className="p-3 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] text-xs"
                  >
                    <div className="flex items-center justify-between font-bold text-[#151515]">
                      <span>{c.authorName}</span>
                      <span className="text-[11px] font-normal text-[#777777]">{c.createdAt}</span>
                    </div>
                    <p className="text-[#151515]/85 mt-1">{c.body}</p>
                  </div>
                ))}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const text = commentInputs[post.id] ?? '';
                    if (!text.trim()) return;
                    addCommentToPost(post.id, text);
                    setCommentInputs((p) => ({ ...p, [post.id]: '' }));
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={commentInputs[post.id] ?? ''}
                    onChange={(e) =>
                      setCommentInputs((p) => ({ ...p, [post.id]: e.target.value }))
                    }
                    placeholder="Add a helpful reply..."
                    className="flex-1 px-3.5 py-2 rounded-full border border-[#E5E5E2] bg-[#F8F8F6] text-xs outline-none focus:border-[#30406B]"
                  />
                  <button
                    type="submit"
                    aria-label="Post reply"
                    className="px-4 py-2 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B] inline-flex items-center gap-1"
                  >
                    <Send className="w-3 h-3" /> Reply
                  </button>
                </form>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Modal
        open={composeOpen}
        onClose={() => setComposeOpen(false)}
        title="Start a Community Discussion"
        subtitle="Share interview insights, compensation context, or ask peers for feedback"
      >
        <form onSubmit={handlePublish} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Topic</label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value as CommunityPost['topic'])}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm bg-white"
            >
              <option value="Interview Prep">Interview Prep</option>
              <option value="Salary & Offers">Salary &amp; Offers</option>
              <option value="Resume Reviews">Resume Reviews</option>
              <option value="Career Switch">Career Switch</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Title *</label>
            <input
              type="text"
              required
              minLength={5}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Clear, specific headline..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm outline-none focus:border-[#30406B]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Details *</label>
            <textarea
              rows={4}
              required
              minLength={15}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Share actionable specifics..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm outline-none focus:border-[#30406B]"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setComposeOpen(false)}
              className="px-4 py-2 rounded-full border border-[#E5E5E2] text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-[#151515] text-white text-xs font-bold"
            >
              Publish Post
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
