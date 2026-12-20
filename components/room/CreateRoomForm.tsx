'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { ensureUser } from '@/lib/ensureUser'

const TYPES = [
  { value: 'story', label: 'Story', hint: 'Prose, written turn by turn' },
  { value: 'poem', label: 'Poem', hint: 'Lines and stanzas on a theme' },
  { value: 'roleplay', label: 'Roleplay', hint: 'Play characters in a shared scene' },
] as const

const RATINGS = [
  { value: 'general', label: 'General' },
  { value: 'teen', label: 'Teen' },
  { value: 'mature', label: 'Mature' },
] as const

const SUGGESTED = [
  'Original', 'Fanfiction', 'Fantasy', 'Sci-Fi', 'Romance',
  'Horror', 'Slice of Life', 'Poetry', 'Open-World', 'Overarching Plot',
]

const MAX_TAGS = 8

export default function CreateRoomForm() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState<string>('story')
  const [rating, setRating] = useState<string>('general')
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function addTag(raw: string) {
    const tag = raw.trim().slice(0, 30)
    if (!tag) return
    if (tags.length >= MAX_TAGS) return
    if (tags.some((t) => t.toLowerCase() === tag.toLowerCase())) return
    setTags([...tags, tag])
  }

  function removeTag(tag: string) {
    setTags(tags.filter((t) => t !== tag))
  }

  function onTagKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addTag(tagInput)
      setTagInput('')
    } else if (e.key === 'Backspace' && !tagInput && tags.length > 0) {
      setTags(tags.slice(0, -1))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    const cleanTitle = title.trim()
    if (cleanTitle.length < 3) {
      setError('Please give your room a title of at least 3 characters.')
      return
    }

    // Include a tag that was typed but not yet confirmed with Enter
    const finalTags = [...tags]
    const pending = tagInput.trim().slice(0, 30)
    if (
      pending &&
      finalTags.length < MAX_TAGS &&
      !finalTags.some((t) => t.toLowerCase() === pending.toLowerCase())
    ) {
      finalTags.push(pending)
    }

    setSubmitting(true)
    try {
      await ensureUser() // anonymous sign-in + profile, if this is a first visit
      const supabase = createClient()
      const { data, error } = await supabase.rpc('create_room', {
        p_title: cleanTitle,
        p_description: description.trim(),
        p_type: type,
        p_rating: rating,
        p_tags: finalTags,
      })
      if (error) throw error
      router.push(`/rooms/${data}`)
    } catch (e) {
      setError((e as { message?: string }).message ?? 'Something went wrong')
      setSubmitting(false)
    }
  }

  const input =
    'w-full rounded-lg border border-line bg-night p-3 text-parchment placeholder:text-mist focus:border-ember focus:outline-none focus:ring-1 focus:ring-ember'

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-8">
      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium">Title</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={80}
          placeholder="e.g. Fantasy World"
          className={`mt-2 ${input}`}
        />
        <p className="mt-1 text-right text-xs text-mist">{title.length} / 80</p>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={500}
          rows={4}
          placeholder="What is this room about? What should writers know before joining?"
          className={`mt-2 resize-y ${input}`}
        />
        <p className="mt-1 text-right text-xs text-mist">{description.length} / 500</p>
      </div>

      {/* Type */}
      <fieldset>
        <legend className="text-sm font-medium">Type</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-3">
          {TYPES.map((t) => (
            <button
              type="button"
              key={t.value}
              onClick={() => setType(t.value)}
              aria-pressed={type === t.value}
              className={`rounded-xl border p-4 text-left transition ${
                type === t.value
                  ? 'border-ember bg-dusk'
                  : 'border-line bg-night hover:border-ember/60'
              }`}
            >
              <span className="block font-serif text-lg">{t.label}</span>
              <span className="mt-1 block text-xs text-mist">{t.hint}</span>
            </button>
          ))}
        </div>
      </fieldset>

      {/* Rating */}
      <fieldset>
        <legend className="text-sm font-medium">Content rating</legend>
        <div className="mt-2 flex gap-2">
          {RATINGS.map((r) => (
            <button
              type="button"
              key={r.value}
              onClick={() => setRating(r.value)}
              aria-pressed={rating === r.value}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${
                rating === r.value
                  ? 'border-ember bg-ember text-ink'
                  : 'border-line text-mist hover:border-ember hover:text-ember'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Tags */}
      <div>
        <label htmlFor="tags" className="block text-sm font-medium">
          Tags <span className="font-normal text-mist">({tags.length} / {MAX_TAGS})</span>
        </label>
        <div className="mt-2 flex flex-wrap gap-2 rounded-lg border border-line bg-night p-2 focus-within:border-ember focus-within:ring-1 focus-within:ring-ember">
          {tags.map((tag) => (
            <span key={tag} className="flex items-center gap-1 rounded-full bg-dusk px-2.5 py-0.5 text-xs text-ember-soft">
              {tag}
              <button
                type="button"
                onClick={() => removeTag(tag)}
                aria-label={`Remove tag ${tag}`}
                className="text-mist transition hover:text-danger"
              >
                ×
              </button>
            </span>
          ))}
          <input
            id="tags"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={onTagKeyDown}
            disabled={tags.length >= MAX_TAGS}
            placeholder={tags.length === 0 ? 'Type a tag and press Enter' : ''}
            className="min-w-[8rem] flex-1 bg-transparent p-1 text-sm text-parchment placeholder:text-mist focus:outline-none"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {SUGGESTED.filter((s) => !tags.some((t) => t.toLowerCase() === s.toLowerCase())).map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => addTag(s)}
              className="rounded-full border border-line px-3 py-1 text-xs text-mist transition hover:border-ember hover:text-ember"
            >
              + {s}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="text-sm text-danger">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="rounded-full bg-ember px-6 py-2.5 font-medium text-ink transition hover:-translate-y-0.5 hover:bg-ember-soft disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? 'Creating...' : 'Create room'}
      </button>
    </form>
  )
}