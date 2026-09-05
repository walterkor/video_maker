// The area above the caption band where scene visuals live.
export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 140,
        bottom: 300,
        left: 120,
        right: 120,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {children}
    </div>
  );
};
