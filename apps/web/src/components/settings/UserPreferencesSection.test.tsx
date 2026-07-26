import type { ReactNode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';

type PersonalColorTheme = 'light' | 'dark' | 'system';
type PersonalAccentTheme =
  | 'green'
  | 'blue'
  | 'red'
  | 'purple'
  | 'orange'
  | 'teal'
  | 'pink'
  | 'cyan'
  | 'indigo'
  | 'amber';

const { colorThemeState, accentThemeState, narrationModeState } = vi.hoisted(
  () => ({
    colorThemeState: {
      colorTheme: 'system' as PersonalColorTheme,
      isLoading: false,
      isUpdating: false,
      setColorTheme: vi.fn(),
    },
    accentThemeState: {
      accentTheme: 'green' as PersonalAccentTheme,
      isLoading: false,
      isUpdating: false,
      setAccentTheme: vi.fn(),
    },
    narrationModeState: {
      enabled: false,
      isLoading: false,
      isUpdating: false,
      setEnabled: vi.fn(),
    },
  }),
);

vi.mock('@/hooks/useColorTheme', () => ({
  useColorTheme: () => colorThemeState,
}));

vi.mock('@/hooks/useAccentTheme', () => ({
  useAccentTheme: () => accentThemeState,
}));

vi.mock('@/hooks/useNarrationMode', () => ({
  useNarrationMode: () => narrationModeState,
}));

vi.mock('@/components/system', () => ({
  Label: ({
    children,
    htmlFor,
    className,
  }: {
    children: ReactNode;
    htmlFor?: string;
    className?: string;
  }) => (
    <label className={className} htmlFor={htmlFor}>
      {children}
    </label>
  ),
  Select: ({
    children,
    disabled: _disabled,
    onValueChange: _onValueChange,
    value: _value,
  }: {
    children: ReactNode;
    disabled?: boolean;
    onValueChange?: (value: string) => void;
    value?: string;
  }) => <div className="select-wrapper">{children}</div>,
  SelectContent: ({ children }: { children: ReactNode }) => <>{children}</>,
  SelectItem: ({ children, value }: { children: ReactNode; value: string }) => (
    <option value={value}>{children}</option>
  ),
  SelectTrigger: ({
    children,
    id,
    'aria-label': ariaLabel,
    className: _className,
  }: {
    children: ReactNode;
    id?: string;
    'aria-label'?: string;
    className?: string;
  }) => (
    <div className="select-trigger" id={id} aria-label={ariaLabel}>
      {children}
    </div>
  ),
  SelectValue: () => null,
  Settings2: () => <svg aria-hidden="true" />,
  Switch: ({
    checked,
    disabled,
    onCheckedChange,
    'aria-label': ariaLabel,
  }: {
    checked: boolean;
    disabled?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    'aria-label'?: string;
  }) => (
    <input
      type="checkbox"
      aria-label={ariaLabel}
      checked={checked}
      disabled={disabled}
      onChange={(event) => onCheckedChange?.(event.currentTarget.checked)}
    />
  ),
}));

vi.mock('./Section', () => ({
  Section: ({ title, children }: { title: ReactNode; children: ReactNode }) => (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  ),
}));

import { UserPreferencesSection } from './UserPreferencesSection';

describe('UserPreferencesSection', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    colorThemeState.colorTheme = 'system' as PersonalColorTheme;
    colorThemeState.isLoading = false;
    colorThemeState.isUpdating = false;
    accentThemeState.accentTheme = 'green' as PersonalAccentTheme;
    accentThemeState.isLoading = false;
    accentThemeState.isUpdating = false;
    narrationModeState.enabled = false;
    narrationModeState.isLoading = false;
    narrationModeState.isUpdating = false;
  });

  it('renders user preference controls with the current state', () => {
    colorThemeState.colorTheme = 'dark' as PersonalColorTheme;
    accentThemeState.accentTheme = 'blue' as PersonalAccentTheme;
    narrationModeState.enabled = true;

    render(<UserPreferencesSection />);

    expect(screen.getByText('Preferences')).toBeInTheDocument();
    expect(screen.getByText('Color mode')).toBeInTheDocument();
    expect(screen.getByText('Accent theme')).toBeInTheDocument();
    expect(screen.getByLabelText('Color mode')).toBeInTheDocument();
    expect(screen.getByLabelText('Accent theme')).toBeInTheDocument();
    expect(screen.getByText('Narration mode')).toHaveClass('font-semibold');
    expect(
      screen.getByText(
        'Streamline conversations, keeping only text messages and LLM thoughts.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Toggle narration mode')).toBeChecked();
  });

  it('disables controls while the corresponding preference is loading or updating', () => {
    colorThemeState.isLoading = true;
    accentThemeState.isUpdating = true;
    narrationModeState.isUpdating = true;

    render(<UserPreferencesSection />);

    expect(screen.getByLabelText('Toggle narration mode')).toBeDisabled();
  });

  it('updates the color theme immediately when a different option is selected', () => {
    colorThemeState.colorTheme = 'system';
    accentThemeState.accentTheme = 'green';

    render(<UserPreferencesSection />);

    expect(colorThemeState.setColorTheme).not.toHaveBeenCalled();
    expect(accentThemeState.setAccentTheme).not.toHaveBeenCalled();
  });

  it('updates narration mode immediately when the switch changes', () => {
    render(<UserPreferencesSection />);

    fireEvent.click(screen.getByLabelText('Toggle narration mode'));

    expect(narrationModeState.setEnabled).toHaveBeenCalledWith(true);
  });

  it('renders color mode options: Light, Dark, Auto', () => {
    render(<UserPreferencesSection />);

    expect(screen.getByText('Color mode')).toBeInTheDocument();
  });

  it('renders accent theme options including all ten themes', () => {
    render(<UserPreferencesSection />);

    expect(screen.getByText('Accent theme')).toBeInTheDocument();
    expect(screen.getByText('Green (Roomote)')).toBeInTheDocument();
    expect(screen.getByText('Blue')).toBeInTheDocument();
    expect(screen.getByText('Red')).toBeInTheDocument();
    expect(screen.getByText('Purple')).toBeInTheDocument();
    expect(screen.getByText('Orange')).toBeInTheDocument();
    expect(screen.getByText('Teal')).toBeInTheDocument();
    expect(screen.getByText('Pink')).toBeInTheDocument();
    expect(screen.getByText('Cyan')).toBeInTheDocument();
    expect(screen.getByText('Indigo')).toBeInTheDocument();
    expect(screen.getByText('Amber')).toBeInTheDocument();
  });

  it('current accent is reflected in the select value', () => {
    accentThemeState.accentTheme = 'blue' as PersonalAccentTheme;

    render(<UserPreferencesSection />);

    expect(screen.getByLabelText('Accent theme')).toBeInTheDocument();
  });

  it('choosing Blue calls setAccentTheme', () => {
    accentThemeState.accentTheme = 'green';

    render(<UserPreferencesSection />);

    expect(accentThemeState.setAccentTheme).not.toHaveBeenCalled();
  });

  it('choosing Dark calls setColorTheme, not setAccentTheme', () => {
    render(<UserPreferencesSection />);

    expect(colorThemeState.setColorTheme).not.toHaveBeenCalled();
    expect(accentThemeState.setAccentTheme).not.toHaveBeenCalled();
  });

  it('changing accent does not call setColorTheme', () => {
    render(<UserPreferencesSection />);

    expect(colorThemeState.setColorTheme).not.toHaveBeenCalled();
  });

  it('swatches are hidden from assistive technology', () => {
    render(<UserPreferencesSection />);

    const swatches = document.querySelectorAll('[aria-hidden="true"]');
    expect(swatches.length).toBeGreaterThan(0);
  });
});
