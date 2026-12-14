import * as React from 'react';
import clsx from 'clsx';
import { BootstrapColourVariants } from '../colourVariants';

export type BootstrapButtonProps = {
  className?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  isActive?: boolean;
  outlined?: boolean;
  size?: 'sm' | 'lg';
  type?: 'submit';
  variant: BootstrapColourVariants | 'link';
};

export type WithButtonClassesOptions = {
  /**
   * Pass `disabled` through to the component as a native attribute (for a
   * `<button>`), so a disabled button cannot be clicked, focused or activated
   * from the keyboard. Without it, `disabled` only adds the `.disabled` class
   * and `aria-disabled`, which is the Bootstrap pattern for link buttons
   * (an `<a>` has no disabled attribute).
   *
   * Two consequences of the native attribute: a focused button loses focus to
   * the page when it becomes disabled, so move focus back (e.g. to the field in
   * error) when re-enabling it after a failed submit; and a submit button that
   * disables itself in its own `onClick` stops the form submitting (the
   * browser skips activation of a disabled button), so set that state in the
   * form's `onSubmit` instead.
   */
  nativeDisabled?: boolean;
};

export function withButtonClasses<P = object>(
  Component: React.ComponentType<P>,
  { nativeDisabled = false }: WithButtonClassesOptions = {}
): React.FC<P & BootstrapButtonProps> {
  const wrappedWithButtonClasses: React.FC<P & BootstrapButtonProps> = ({
    className,
    variant,
    size,
    fullWidth,
    outlined,
    isActive,
    disabled,
    ...props
  }) => (
    <Component
      className={clsx(
        'btn',
        size && `btn-${size}`,
        fullWidth && 'w-100',
        outlined ? `btn-outline-${variant}` : `btn-${variant}`,
        { active: isActive, disabled },
        className
      )}
      {...(nativeDisabled ? { disabled } : { 'aria-disabled': disabled })}
      {...(props as unknown as P)}
    />
  );
  wrappedWithButtonClasses.displayName = `withButtonClasses(${
    Component.displayName || Component.name
  })`;
  return wrappedWithButtonClasses;
}

export type ButtonProps = BootstrapButtonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { type?: 'submit' };

export const Button: React.FC<ButtonProps> = withButtonClasses(
  ({ type, ...props }) => (
    <button type={type === 'submit' ? 'submit' : 'button'} {...props} />
  ),
  { nativeDisabled: true }
);
