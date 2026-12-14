import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { Button, withButtonClasses } from '../src';

describe('Button', () => {
  it('is natively disabled', () => {
    const onClick = vi.fn();
    render(
      <Button variant="primary" disabled onClick={onClick}>
        Save
      </Button>
    );
    const button = screen.getByRole('button', { name: 'Save' });

    expect(button).toHaveProperty('disabled', true);
    expect(button.className.split(' ')).toEqual(
      expect.arrayContaining(['btn', 'btn-primary', 'disabled'])
    );
    expect(button.hasAttribute('aria-disabled')).toBe(false);

    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('does not submit its form when disabled', () => {
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Button variant="primary" type="submit" disabled>
          Save
        </Button>
      </form>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('is enabled by default', () => {
    render(<Button variant="primary">Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });

    expect(button).toHaveProperty('disabled', false);
    expect(button.classList.contains('disabled')).toBe(false);
  });
});

describe('withButtonClasses', () => {
  it('marks link buttons disabled with a class and aria-disabled only', () => {
    const LinkButton = withButtonClasses(
      ({
        children,
        ...props
      }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
        <a role="button" {...props}>
          {children}
        </a>
      )
    );
    render(
      <LinkButton variant="primary" href="/x" disabled>
        Go
      </LinkButton>
    );
    const link = screen.getByRole('button', { name: 'Go' });

    expect(link.className.split(' ')).toEqual(
      expect.arrayContaining(['btn', 'disabled'])
    );
    expect(link.getAttribute('aria-disabled')).toBe('true');
    expect(link.hasAttribute('disabled')).toBe(false);
  });
});
