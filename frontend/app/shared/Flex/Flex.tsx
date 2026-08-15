import React from 'react';

interface FlexProps {
  flexDirection?: 'row' | 'column';
  justifyContent?: string;
  alignItems?: string;
}
const Flex: React.FC<React.PropsWithChildren<FlexProps>> = ({
  flexDirection,
  justifyContent = 'space-between',
  alignItems = 'center',
  children,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection,
        alignItems,
        justifyContent,
        gap: 12,
      }}
    >
      {children}
    </div>
  );
};

export default Flex;
