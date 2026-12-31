import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { projects, filters } from '@/data/projects';
import { credentials, events, previews } from '@/data/credentials';
import { profile } from '@/data/profile';
import Contact from '@/components/Contact';

describe('Portfolio content', () => {
  it('keeps the three featured projects discoverable', () => {
    expect(projects).toHaveLength(3);
    for (const category of filters.slice(1))
      expect(projects.some((p) => p.filters.includes(category))).toBe(true);
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
  });
  it('keeps academic scores out of the gallery and public copy', () => {
    expect(JSON.stringify({ credentials, events, projects, profile })).not.toMatch(
      /cgpa|sgpa|grade|\d+%/i,
    );
    expect(previews.map((c) => c.file)).not.toContain('java-training.png');
    expect(previews.map((c) => c.file)).not.toContain('git-training.png');
  });
  it('only previews documented credentials with assets', () => {
    expect(previews.every((c) => /\.(png|pdf)$/.test(c.file))).toBe(true);
    expect(previews).toHaveLength(9);
  });
});
describe('Contact', () => {
  it('validates required fields and uses the published contact address', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    render(<Contact />);
    const name = screen.getByLabelText('Name');
    fireEvent.change(name, { target: { value: '   ' } });
    expect(name).toBeInvalid();
    fireEvent.change(name, { target: { value: 'Harshdeep' } });
    expect(name).toBeValid();
    const email = screen.getByLabelText('Email');
    fireEvent.change(email, { target: { value: 'invalid' } });
    expect(email).toBeInvalid();
    fireEvent.click(screen.getByRole('button', { name: 'Copy email' }));
    expect(writeText).toHaveBeenCalledWith(profile.email);
    await waitFor(() => expect(screen.getByText('Email copied')).toBeVisible());
  });
});
