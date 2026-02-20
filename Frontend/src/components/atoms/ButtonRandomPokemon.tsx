type Props = {
    children: React.ReactNode;
    onClick?: () => void;
};

export const Button = ({ children, onClick}: Props) => {
    return (
        <button
            onClick={onClick}
            style={{
                padding: "8px 16px",
                backgroundColor: "#ef5350",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
            }}
        >
            {children}
            </button>  
     )
}