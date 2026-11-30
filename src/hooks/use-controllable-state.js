// useControllableState from Hirael <https://hirael.com/utilities/hooks/use-controllable-state>
// MIT · Mohammad Shehadeh · https://github.com/MohammadShehadeh/hirael

import * as React from 'react';

/** A value that is either controlled through `prop` or kept internally, with one setter for both. */
export const useControllableState = (
  {
    prop,
    defaultProp,
    onChange
  }
) => {
  const [uncontrolled, setUncontrolled] = React.useState(defaultProp);
  const isControlled = prop !== undefined;
  const value = isControlled ? prop : uncontrolled;

  // Read through a ref so an inline `onChange` doesn't give the setter a new identity every render,
  // which would defeat the memoized context values built on it.
  const onChangeRef = React.useRef(onChange);

  React.useLayoutEffect(() => {
    onChangeRef.current = onChange;
  });

  const setValue = (next) => {
    if (!isControlled) setUncontrolled(next);
    onChangeRef.current?.(next);
  };

  return [value, setValue];
};
