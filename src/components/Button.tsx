type ButtonVariant = 'primary' | 'secondary';

const base = 'flex-1 font-bold text-2xl rounded-2xl py-5 transition-colors whitespace-nowrap text-center';
const variants: Record<ButtonVariant, string> = {
  primary:   'bg-[#ff7700] border-4 border-[#ff7700] text-white hover:bg-[#e56d00] hover:border-[#e56d00]',
  secondary: 'bg-[#f0f0f0] border-4 border-[#f0f0f0] text-[#404040] hover:bg-[#e5e5e5] hover:border-[#e5e5e5]',
};

// <button> 으로 렌더링
interface ButtonElementProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: ButtonVariant;
  children: React.ReactNode;
  asLabel?: false;
}

// <label> + hidden <input> 으로 렌더링
interface LabelElementProps {
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  asLabel: true;
  accept: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  capture?: React.InputHTMLAttributes<HTMLInputElement>['capture'];
}

type ButtonProps = ButtonElementProps | LabelElementProps;

export default function Button(props: ButtonProps) {
  const { variant = 'primary', className = '', children } = props;
  const cls = `${base} ${variants[variant]} ${className}`;

  if (props.asLabel) {
    const { accept, onChange, capture } = props;
    return (
      <label className={`cursor-pointer ${cls}`}>
        {children}
        <input
          type="file"
          accept={accept}
          capture={capture}
          className="hidden"
          onChange={onChange}
        />
      </label>
    );
  }

  const { asLabel: _, variant: _v, className: _c, children: _ch, ...rest } = props as ButtonElementProps;
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
