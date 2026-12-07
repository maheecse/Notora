export const NOTE_TYPES = ['Lecture Notes', 'Programming', 'Assignment', 'Exam Preparation', 'Research', 'Personal'];

export const buildContent = (type, body) => `Type: ${type}\n\n${body}`;

export function parseContent(content = '') {
  const m = content.match(/^Type: (.+?)\n\n([\s\S]*)$/);
  return m ? { type: m[1], body: m[2] } : { type: 'Personal', body: content };
}
