### AlertBar

#### Usage

To use `AlertBar`, you can import the component from the `@dhis2/ui` library  


```js
import { AlertBar } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|actions|custom|||An array of 0-2 action objects <br/>`[{label: "Save", onClick: clickHandler}]`|
|children|string|||The message string for the alert|
|className|string||||
|critical|custom|||Alert bars with `critical` will not autohide|
|dataTest|string|``'dhis2-uicore-alertbar'``|||
|duration|number|``8000``||How long you want the notification to display, in `ms`, when it's not permanent|
|hidden|boolean|||AlertBar will be hidden on creation when this is set to true|
|icon|custom|``true``||A specific icon to override the default icon in the bar.<br/>If `false` is provided, no icon will be shown.|
|permanent|boolean|||When set, AlertBar will not autohide|
|success|custom||||
|warning|custom|||Alert bars with `warning` will not autohide|
|onHidden|function||||

### AlertStack

#### Usage

To use `AlertStack`, you can import the component from the `@dhis2/ui` library  


```js
import { AlertStack } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-alertstack'``|||

### Box

#### Usage

To use `Box`, you can import the component from the `@dhis2/ui` library  


```js
import { Box } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-box'``|||
|height|string||||
|marginTop|string||||
|maxHeight|string||||
|maxWidth|string||||
|minHeight|string||||
|minWidth|string||||
|overflow|string||||
|width|string||||

### Button

#### Usage

To use `Button`, you can import the component from the `@dhis2/ui` library  


```js
import { Button } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Component to render inside the button|
|className|string|||A className that will be passed to the `<button>` element|
|dataTest|string|``'dhis2-uicore-button'``||A string that will be applied as a `data-test` attribute on the button element<br/>for identification during testing|
|destructive|boolean|||Applies 'destructive' button appearance, implying a dangerous action.|
|disabled|boolean|||Applies a greyed-out appearance and makes the button non-interactive|
|icon|element|||An icon element to display inside the button|
|initialFocus|boolean|||Use this variant to capture the initial focus on the page.|
|large|custom|||Makes the button large. Mutually exclusive with `small`|
|loading|boolean|||Sets the button into a loading state|
|name|string|||Sets `name` attribute on button element.<br/>Gets passed as part of the first argument to callbacks (see `onClick`).|
|primary|boolean|||Applies 'primary' button appearance, implying the most important action.|
|secondary|boolean|||Applies 'secondary' button appearance.|
|small|custom|||Makes the button small. Mutually exclusive with `large` prop|
|tabIndex|string|||Tab index for focusing the button with a keyboard|
|toggled|boolean|||Changes appearance of button to an on/off state|
|type|'submit' │ 'reset' │ 'button'|``'button'``||Sets `type` attribute on `<button>` element|
|value|string|||Value associated with the button.<br/>Gets passed as part of the first argument to callbacks (see `onClick`).|
|onBlur|function|||Callback to trigger on de-focus (blur).<br/>Called with same args as `onClick`|
|onClick|function|||Callback to trigger on click.<br/>Called with args `({ value, name }, event)`|
|onFocus|function|||Callback to trigger on focus. Called with same args as `onClick`|
|onKeyDown|function|||Callback to trigger on key-down. Called with same args as `onClick`|

### ButtonStrip

#### Usage

To use `ButtonStrip`, you can import the component from the `@dhis2/ui` library  


```js
import { ButtonStrip } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-buttonstrip'``|||
|end|custom|||Horizontal alignment for buttons. Mutually exclusive with `middle` prop|
|middle|custom|||Horizontal alignment. Mutually exclusive with `end` prop|

### DropdownButton

#### Usage

To use `DropdownButton`, you can import the component from the `@dhis2/ui` library  


```js
import { DropdownButton } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Children to render inside the buton|
|className|string||||
|component|element|||Component to show/hide when button is clicked|
|dataTest|string|``'dhis2-uicore-dropdownbutton'``|||
|destructive|boolean|||Applies 'destructive' button appearance, implying a dangerous action.|
|disabled|boolean|||Make the button non-interactive|
|icon|element||||
|initialFocus|boolean|||Grants button initial focus on the page|
|large|custom|||Button size. Mutually exclusive with `small` prop|
|name|string||||
|open|boolean|||Controls popper visibility. When implementing this prop the component becomes a controlled component|
|primary|boolean|||Applies 'primary' button appearance, implying the most important action.|
|secondary|boolean|||Applies 'secondary' button appearance.|
|small|custom|||Button size. Mutually exclusive with `large` prop|
|tabIndex|string||||
|type|'submit' │ 'reset' │ 'button'|||Type of button. Can take advantage of different default behavior|
|value|string||||
|onClick|custom|||Callback triggered on click.<br/>Called with signature `({ name: string, value: string, open: bool }, event)`<br/>Is required when using the `open` prop to override the internal<br/>state.|

### SplitButton

#### Usage

To use `SplitButton`, you can import the component from the `@dhis2/ui` library  


```js
import { SplitButton } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|string||||
|className|string||||
|component|element|||Component to render when the dropdown is opened|
|dataTest|string|``'dhis2-uicore-splitbutton'``|||
|destructive|boolean|||Applies 'destructive' button appearance, implying a dangerous action.|
|disabled|boolean|||Disables the button and makes it uninteractive|
|icon|element|||An icon to add inside the button|
|initialFocus|boolean|||Grants the button the initial focus|
|large|custom|||Changes button size. Mutually exclusive with `small` prop|
|name|string||||
|open|boolean|||Controls popper visibility. When implementing this prop the component becomes a controlled component|
|primary|boolean|||Applies 'primary' button appearance, implying the most important action.|
|secondary|boolean|||Applies 'secondary' button appearance.|
|small|custom|||Changes button size. Mutually exclusive with `large` prop|
|tabIndex|string||||
|type|'submit' │ 'reset' │ 'button'|||Type of button. Applied to html `button` element|
|value|string|||Value associated with the button. Passed in object to onClick handler|
|onClick|function|||Callback triggered when the main button is clicked.<br/>Called with signature `({ name: string, value: string, open: bool }, event)`|
|onToggle|custom|||Callback triggered when the dropdown is toggled (by clicking the chevron, pressing Escape, or clicking the backdrop).<br/>Called with signature `({ name: string, value: string, open: bool }, event)`.<br/>Required if `open` prop is used (controlled component).|

### Calendar

#### Usage

To use `Calendar`, you can import the component from the `@dhis2/ui` library  


```js
import { Calendar } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|calendar|any||*|the calendar to use such gregory, ethiopic, nepali - full supported list here: https://github.com/dhis2/multi-calendar-dates/blob/main/src/constants/calendars.ts|
|onDateSelect|function||*|Called with signature `(null)` \|\| `({ dateCalendarString: string, validation: { error: boolean, warning: boolean, validationText: string} })` with `dateCalendarString` being the stringified date in the specified calendar in the format `yyyy-MM-dd`|
|cellSize|string|``'32px'``||the size of a single cell in the table forming the calendar|
|date|string|||the currently selected date using an iso-like format YYYY-MM-DD, in the calendar system provided (not iso8601)|
|dir|'ltr' │ 'rtl'|||the direction of the library - internally the library will use rtl for rtl-languages but this can be overridden here for more control|
|locale|string|||any valid locale -  if none provided, the internal library will fallback to the user locale (more info here: https://github.com/dhis2/multi-calendar-dates/blob/main/src/hooks/internal/useResolvedLocaleOptions.ts#L15)|
|numberingSystem|string|||numbering system to use - full list here https://github.com/dhis2/multi-calendar-dates/blob/main/src/constants/numberingSystems.ts|
|pastOnly|boolean|||When true, only shows years in the past (current year and earlier)|
|timeZone|string|||the timeZone to use|
|weekDayFormat|'narrow' │ 'short' │ 'long'|``'narrow'``||the format to display for the week day, i.e. Monday (long), Mon (short), M (narrow)|
|width|string|``'240px'``||the width of the calendar component|

### CalendarInput

#### Usage

To use `CalendarInput`, you can import the component from the `@dhis2/ui` library  


```js
import { CalendarInput } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|calendar|any||*|the calendar to use such gregory, ethiopic, nepali - full supported list here: https://github.com/dhis2/multi-calendar-dates/blob/main/src/constants/calendars.ts|
|onDateSelect|function||*|Called with signature `(null)` \|\| `({ dateCalendarString: string, validation: { error: boolean, warning: boolean, validationText: string} })` with `dateCalendarString` being the stringified date in the specified calendar in the format `yyyy-MM-dd`|
|cellSize|string|||the size of a single cell in the table forming the calendar|
|clearable|boolean|||Whether the clear button is displayed|
|dataTest|string|||'data-test' attribute of `InputField` component|
|date|string|||the currently selected date using an iso-like format YYYY-MM-DD, in the calendar system provided (not iso8601)|
|dir|'ltr' │ 'rtl'|||the direction of the library - internally the library will use rtl for rtl-languages but this can be overridden here for more control|
|format|'YYYY-MM-DD' │ 'DD-MM-YYYY'|||The date format to use either `YYYY-MM-DD` or `DD-MM-YYYY`|
|inputWidth|string|||the width of input field|
|locale|string|||any valid locale -  if none provided, the internal library will fallback to the user locale (more info here: https://github.com/dhis2/multi-calendar-dates/blob/main/src/hooks/internal/useResolvedLocaleOptions.ts#L15)|
|maxDate|string|||The maximum selectable date|
|minDate|string|||The minimum selectable date|
|numberingSystem|string|||numbering system to use - full list here https://github.com/dhis2/multi-calendar-dates/blob/main/src/constants/numberingSystems.ts|
|pastOnly|boolean|||When true, only shows years in the past (current year and earlier)|
|strictValidation|boolean|||Whether to use strict validation by showing errors for out-of-range dates when enabled (default), and warnings when disabled|
|weekDayFormat|'narrow' │ 'short' │ 'long'|||the format to display for the week day, i.e. Monday (long), Mon (short), M (narrow)|
|width|string|||the width of the calendar component|

### Card

#### Usage

To use `Card`, you can import the component from the `@dhis2/ui` library  


```js
import { Card } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-card'``|||

### Center

#### Usage

To use `Center`, you can import the component from the `@dhis2/ui` library  


```js
import { Center } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-centeredcontent'``|||
|position|'top' │ 'middle' │ 'bottom'|``'middle'``||Vertical alignment|

### Checkbox

#### Usage

To use `Checkbox`, you can import the component from the `@dhis2/ui` library  


```js
import { Checkbox } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|checked|custom|``false``|||
|className|string||||
|dataTest|string|``'dhis2-uicore-checkbox'``|||
|dense|boolean||||
|disabled|boolean||||
|error|custom||||
|indeterminate|custom|``false``|||
|initialFocus|boolean||||
|label|node||||
|name|string||||
|tabIndex|string||||
|valid|custom||||
|value|string||||
|warning|custom||||
|onBlur|function||||
|onChange|function|||Called with signature `(object, event)`|
|onFocus|function||||
|onKeyDown|function||||

### CheckboxField

#### Usage

To use `CheckboxField`, you can import the component from the `@dhis2/ui` library  


```js
import { CheckboxField } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|checked|boolean||||
|className|string||||
|dataTest|string|``'dhis2-uiwidgets-checkboxfield'``|||
|dense|boolean|||Smaller dimensions for information-dense layouts|
|disabled|boolean|||Disables the checkbox|
|error|custom|||Applies 'error' styling to checkbox and validation text for feedback. Mutually exclusive with `warning` and `valid` props|
|helpText|string|||Useful instructions for the user|
|initialFocus|boolean||||
|label|node|||Labels the checkbox|
|name|string|||Name associate with the checkbox. Passed in object as argument to event handlers|
|required|boolean|||Adds an asterisk to indicate this field is required|
|tabIndex|string||||
|valid|custom|||Applies 'valid' styling to checkbox and validation text for feedback. Mutually exclusive with `warning` and `error` props|
|validationText|string|||Adds text below the checkbox to provide validation feedback. Acquires styles from `valid`, `warning` and `error` statuses|
|value|string|||Value associated with the checkbox. Passed in object as argument to event handlers|
|warning|custom|||Applies 'warning' styling to checkbox and validation text for feedback. Mutually exclusive with `valid` and `error` props|
|onBlur|function|||Called with signature `({ name: string, value: string, checked: bool }, event)`|
|onChange|function|||Called with signature `({ name: string, value: string, checked: bool }, event)`|
|onFocus|function|||Called with signature `({ name: string, value: string, checked: bool }, event)`|
|onKeyDown|function|||Called with signature `({ name: string, value: string, checked: bool }, event)`|

### Chip

#### Usage

To use `Chip`, you can import the component from the `@dhis2/ui` library  


```js
import { Chip } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|any||||
|className|string||||
|dataTest|string|``'dhis2-uicore-chip'``|||
|dense|boolean||||
|disabled|boolean||||
|dragging|boolean||||
|icon|element||||
|marginBottom|number|``4``||`margin-bottom` value, applied in `px`|
|marginInlineEnd|number|||`margin-inline-end` value, applied in `px`|
|marginInlineStart|number|||`margin-inline-start` value, applied in `px`|
|marginLeft|number|||`margin-inline-start` value, applied in `px`|
|marginRight|number|||`margin-inline-end` value, applied in `px`|
|marginTop|number|``4``||`margin-top` value, applied in `px`|
|overflow|boolean||||
|selected|boolean||||
|onClick|function||||
|onRemove|function||||

### Cover

#### Usage

To use `Cover`, you can import the component from the `@dhis2/ui` library  


```js
import { Cover } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-componentcover'``|||
|translucent|boolean|||Adds a semi-transparent background to the cover|
|onClick|function||||

### CssReset

#### Usage

To use `CssReset`, you can import the component from the `@dhis2/ui` library  


```js
import { CssReset } from '@dhis2/ui'
```



### CssVariables

#### Usage

To use `CssVariables`, you can import the component from the `@dhis2/ui` library  


```js
import { CssVariables } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|colors|boolean|``false``|||
|elevations|boolean|``false``|||
|layers|boolean|``false``|||
|spacers|boolean|``false``|||
|theme|boolean|``false``|||

### Divider

#### Usage

To use `Divider`, you can import the component from the `@dhis2/ui` library  


```js
import { Divider } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|className|string||||
|dataTest|string|``'dhis2-uicore-divider'``|||
|dense|boolean||||
|margin|string|```${spacers.dp8} 0```|||

### Field

#### Usage

To use `Field`, you can import the component from the `@dhis2/ui` library  


```js
import { Field } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-field'``|||
|disabled|boolean|||Disabled status, shown when mouse is over label|
|error|custom|||Field status. Mutually exclusive with `valid` and `warning` props|
|helpText|string|||Useful text within the field|
|helpTextId|string|||id passed to the help text element|
|label|string|||Label at the top of the field|
|labelId|string|||id passed to the label element|
|name|string|||`name` will become the target of the `for`/`htmlFor` attribute on the `<label>` element|
|required|boolean|||Inidcates this field is required|
|valid|custom|||Field status. Mutually exclusive with `error` and `warning` props|
|validationText|string|||Feedback given related to validation status of field|
|validationTextId|string|||id passed to the validation text element|
|warning|custom|||Field status. Mutually exclusive with `valid` and `error` props|

### FieldGroup

#### Usage

To use `FieldGroup`, you can import the component from the `@dhis2/ui` library  


```js
import { FieldGroup } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uiwidgets-fieldsetfield'``|||
|disabled|boolean|||Disables the form controls within|
|error|custom|||Applies 'error' styling to validation text for feedback. Mutually exclusive with `warning` and `valid` props|
|helpText|string|||Useful instructions for the user|
|label|string|||Labels the Field Group|
|name|string|||Name associate with the Field Group. Passed in object as argument to event handlers|
|required|boolean|||Adds an asterisk to indicate this field is required|
|valid|custom|||Applies 'valid' styling to validation text for feedback. Mutually exclusive with `warning` and `error` props|
|validationText|string|||Adds text at the bottom of the field to provide validation feedback. Acquires styles from `valid`, `warning` and `error` statuses|
|warning|custom|||Applies 'warning' styling to validation text for feedback. Mutually exclusive with `valid` and `error` props|

### FieldSet

#### Usage

To use `FieldSet`, you can import the component from the `@dhis2/ui` library  


```js
import { FieldSet } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-fieldset'``|||

### FileInput

#### Usage

To use `FileInput`, you can import the component from the `@dhis2/ui` library  


```js
import { FileInput } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|accept|string|``'*'``||The `accept` attribute of the [native file input](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#accept)|
|ariaDescribedBy|string|||Sets an aria-describedby attribute on the button|
|ariaLabelledBy|string|||Sets an aria-labelledby attribute on the button|
|buttonLabel|string||||
|className|string||||
|dataTest|string|``'dhis2-uicore-fileinput'``|||
|disabled|boolean||||
|error|custom|||Input status. Mutually exclusive with `warning` and `valid`|
|initialFocus|boolean||||
|large|custom|||Button size. Mutually exclusive with `small`|
|multiple|boolean|||The `multiple` attribute of the [native file input](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#multiple)|
|name|string||||
|small|custom|||Button size. Mutually exclusive with `large`|
|tabIndex|string||||
|valid|custom|||Input status. Mutually exclusive with `warning` and `error`|
|warning|custom|||Input status. Mutually exclusive with `valid` and `error`|
|onBlur|function|||Called with signature `(object, event)`|
|onChange|function|||Called with signature `(object, event)`|
|onFocus|function|||Called with signature `(object, event)`|
|onKeyDown|function|||Called with signature `(object, event)`|

### FileInputField

#### Usage

To use `FileInputField`, you can import the component from the `@dhis2/ui` library  


```js
import { FileInputField } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|accept|string|``'*'``||The `accept` attribute of the [native file input](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#accept)|
|buttonLabel|string │ function|``() => i18n.t('Upload a file')``||Text on the button|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uiwidgets-fileinputfield'``|||
|disabled|boolean|||Disables the button|
|error|custom|||Applies 'error' styling to the validation text. Mutually exclusive with `warning` and `valid` props|
|helpText|string|||Useful guiding text for the user|
|initialFocus|boolean||||
|label|string|||A descriptive label above the button|
|large|custom|||Size of the button. Mutually exclusive with the `small` prop|
|multiple|boolean|||The `multiple` attribute of the [native file input](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#multiple)|
|name|string|||Name associated with input. Passed to event handler callbacks|
|placeholder|string │ function|``() => i18n.t('No file uploaded yet')``||Placeholder below the button|
|required|boolean|||Adds an asterisk to indicate this field is required|
|small|custom|||Size of the button. Mutually exclusive with the `large` prop|
|statusMessage|string|||Message announced to screen readers, e.g. when files are added to or removed from the list|
|tabIndex|string||||
|valid|custom|||Applies 'valid' styling to the validation text. Mutually exclusive with `warning` and `error` props|
|validationText|string|||Text below the button that provides validation feedback|
|warning|custom|||Applies 'warning' styling to the validation text. Mutually exclusive with `valid` and `error` props|
|onBlur|function||||
|onChange|function|||Called with signature `({ name: string, files: [] }, event)`|
|onFocus|function|||Called with signature `({ name: string, files: [] }, event)`|
|onKeyDown|function|||Called with signature `({ name: string, files: [] }, event)`|

### FileListItem

#### Usage

To use `FileListItem`, you can import the component from the `@dhis2/ui` library  


```js
import { FileListItem } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|onRemove|function||*||
|cancelText|string||||
|className|string||||
|dataTest|string|``'dhis2-uicore-filelistitem'``|||
|label|string||||
|loading|boolean||||
|removeText|string||||
|onCancel|function||||

### FileListPlaceholder

#### Usage

To use `FileListPlaceholder`, you can import the component from the `@dhis2/ui` library  


```js
import { FileListPlaceholder } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|string||||
|dataTest|string|``'dhis2-uicore-filelistplaceholder'``|||

### FileList

#### Usage

To use `FileList`, you can import the component from the `@dhis2/ui` library  


```js
import { FileList } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-filelist'``|||

### HeaderBar

#### Usage

To use `HeaderBar`, you can import the component from the `@dhis2/ui` library  


```js
import { HeaderBar } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|appName|string||||
|className|string||||
|skipI18n|boolean|||`skipI18n` skips initalising internationalisation in the UI component<br/>This is useful for app-platform apps, as the platform already sets i18n, so it can skip i18n (and avoid race conditions).<br/>For non-platform apps, they can continue relying on this logic running for backwards compatibility.|
|updateAvailable|boolean||||
|onApplyAvailableUpdate|function||||

### Logo

#### Usage

To use `Logo`, you can import the component from the `@dhis2/ui` library  


```js
import { Logo } from '@dhis2/ui'
```



### Help

#### Usage

To use `Help`, you can import the component from the `@dhis2/ui` library  


```js
import { Help } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|string||||
|className|string||||
|dataTest|string|``'dhis2-uicore-help'``|||
|error|custom||||
|id|string||||
|valid|custom||||
|warning|custom||||

### Input

#### Usage

To use `Input`, you can import the component from the `@dhis2/ui` library  


```js
import { Input } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|ariaControls|string|||Add an aria-controls attribute to the input element *|
|ariaHaspopup|string|||Add an aria-haspopup attribute to the input element *|
|ariaLabel|string|||Add an aria-label attribute to the input element *|
|autoComplete|string|||The [native `autocomplete` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-autocomplete)|
|className|string||||
|clearable|boolean|||Makes the input field clearable|
|dataTest|string|``'dhis2-uicore-input'``|||
|dense|boolean|||Makes the input smaller|
|disabled|boolean|||Disables the input|
|error|custom|||Applies 'error' appearance for validation feedback. Mutually exclusive with `valid` and `warning` props|
|initialFocus|boolean|||The input grabs initial focus on the page|
|loading|boolean|||Adds a loading indicator beside the input|
|max|string|||The [native `max` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-max), for use when `type` is `'number'`|
|min|string|||The [native `min` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-min), for use when `type` is `'number'`|
|name|string|||Name associated with the input. Passed to event handler callbacks in object|
|placeholder|string|||Placeholder text for the input|
|prefixIcon|element|||Add prefix icon|
|readOnly|boolean|||Makes the input read-only|
|role|string|||Sets a role attribute on the input|
|step|string|||The [native `step` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-step), for use when `type` is `'number'`|
|tabIndex|string||||
|type|inputTypes|``'text'``||The native input `type` attribute|
|valid|custom|||Applies 'valid' appearance for validation feedback. Mutually exclusive with `error` and `warning` props|
|value|string|||Value in the input. Can be used to control the component (recommended). Passed to event handler callbacks in object|
|warning|custom|||Applies 'warning' appearance for validation feedback. Mutually exclusive with `valid` and `error` props|
|width|string|||Defines the width of the input. Can be any valid CSS measurement|
|onBlur|function|||Called with signature `({ name: string, value: string }, event)`|
|onChange|function|||Called with signature `({ name: string, value: string }, event)`|
|onFocus|function|||Called with signature `({ name: string, value: string }, event)`|
|onKeyDown|function|||Called with signature `({ name: string, value: string }, event)`|

### InputField

#### Usage

To use `InputField`, you can import the component from the `@dhis2/ui` library  


```js
import { InputField } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|autoComplete|string|||The [native `autocomplete` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-autocomplete)|
|className|string||||
|clearable|boolean|||Makes the input field clearable|
|dataTest|string|``'dhis2-uiwidgets-inputfield'``|||
|dense|boolean|||Makes the input smaller|
|disabled|boolean|||Disables the input|
|error|custom|||Applies 'error' appearance for validation feedback. Mutually exclusive with `valid` and `warning` props|
|helpText|string|||Guiding text for how to use this input|
|initialFocus|boolean|||The input grabs initial focus on the page|
|inputWidth|string|||Defines the width of the input. Can be any valid CSS measurement|
|label|string|||Label text for the input|
|loading|boolean|||Adds a loading indicator beside the input|
|max|string|||The [native `max` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-max), for use when `type` is `'number'`|
|min|string|||The [native `min` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-min), for use when `type` is `'number'`|
|name|string|||Name associated with the input. Passed to event handler callbacks in object|
|placeholder|string|||Placeholder text for the input|
|prefixIcon|element|||Add prefix icon|
|readOnly|boolean|||Makes the input read-only|
|required|boolean|||Indicates this input is required|
|step|string|||The [native `step` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-step), for use when `type` is `'number'`|
|tabIndex|string||||
|type|inputTypes|||Type of input|
|valid|custom|||Applies 'valid' appearance for validation feedback. Mutually exclusive with `error` and `warning` props|
|validationText|string|||Text below input for validation feedback. Receives styles depending on validation status|
|value|string|||Value in the input. Can be used to control the component (recommended). Passed to event handler callbacks in object|
|warning|custom|||Applies 'warning' appearance for validation feedback. Mutually exclusive with `valid` and `error` props|
|onBlur|function|||Called with signature `({ name: string, value: string }, event)`|
|onChange|function|||Called with signature `({ name: string, value: string }, event)`|
|onFocus|function|||Called with signature `({ name: string, value: string }, event)`|
|onKeyDown|function|||Called with signature `({ name: string, value: string }, event)`|

### IntersectionDetector

#### Usage

To use `IntersectionDetector`, you can import the component from the `@dhis2/ui` library  


```js
import { IntersectionDetector } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|rootRef|\{<br/>  "current": "instanceOf(HTMLElement)"<br/>}||*|React ref on other component to detect intersections with|
|onChange|function||*|Called with signature `({ isIntersecting: bool })`|
|children|any||||
|className|string||||
|dataTest|string|``'dhis2-uicore-intersectiondetector'``|||
|threshold|number|``0``||The [threshold](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API#Intersection_observer_options) value: a value from 0.0 to 1.0 that controls the point at which an intersecting component is considered 'intersected' or 'visible' and the onChange callback triggers|

### Label

#### Usage

To use `Label`, you can import the component from the `@dhis2/ui` library  


```js
import { Label } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|string||||
|className|string||||
|dataTest|string|``'dhis2-uicore-label'``|||
|disabled|boolean||||
|htmlFor|string||||
|id|string||||
|required|boolean||||

### Layer

#### Usage

To use `Layer`, you can import the component from the `@dhis2/ui` library  


```js
import { Layer } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-layer'``|||
|disablePortal|boolean|||Disable the Portal, useful for nesting layers|
|level|number │ string|``'auto'``||Z-index level|
|position|'absolute' │ 'fixed'|``'fixed'``|||
|translucent|boolean|||Adds a semi-transparent background|
|onBackdropClick|function|||Backdrop click handler|
|onClick|custom|||Click handler - DEPRECATED|

### Legend

#### Usage

To use `Legend`, you can import the component from the `@dhis2/ui` library  


```js
import { Legend } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-legend'``|||
|required|boolean|||Indicates the associated field set is required|

### CircularLoader

#### Usage

To use `CircularLoader`, you can import the component from the `@dhis2/ui` library  


```js
import { CircularLoader } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|aria-label|string||||
|className|string||||
|dataTest|string|``'dhis2-uicore-circularloader'``|||
|extrasmall|custom||||
|invert|boolean||||
|large|custom||||
|small|custom||||

### LinearLoader

#### Usage

To use `LinearLoader`, you can import the component from the `@dhis2/ui` library  


```js
import { LinearLoader } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|amount|number||*|The progression in percent without the '%' sign|
|aria-label|string||||
|className|string||||
|dataTest|string|``'dhis2-uicore-linearloader'``|||
|invert|boolean|||Use inverted color scheme|
|margin|string|``spacers.dp12``||The margin around the loader, can be a full shorthand|
|width|string|``'300px'``||The width of the entire indicator|

### LogoIcon

#### Usage

To use `LogoIcon`, you can import the component from the `@dhis2/ui` library  


```js
import { LogoIcon } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|className|string||||
|dataTest|string|``'dhis2-uicore-logoicon'``|||

### LogoIconWhite

#### Usage

To use `LogoIconWhite`, you can import the component from the `@dhis2/ui` library  


```js
import { LogoIconWhite } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|className|string||||
|dataTest|string|``'dhis2-uicore-logoiconwhite'``|||

### Logo

#### Usage

To use `Logo`, you can import the component from the `@dhis2/ui` library  


```js
import { Logo } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|className|string||||
|dataTest|string|``'dhis2-uicore-logo'``|||

### LogoWhite

#### Usage

To use `LogoWhite`, you can import the component from the `@dhis2/ui` library  


```js
import { LogoWhite } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|className|string||||
|dataTest|string|``'dhis2-uicore-logowhite'``|||

### FlyoutMenu

#### Usage

To use `FlyoutMenu`, you can import the component from the `@dhis2/ui` library  


```js
import { FlyoutMenu } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Typically, but not limited to, `MenuItem` components|
|className|string||||
|closeMenu|function|||when Escape key is pressed, this function is called to close the flyout menu|
|dataTest|string|``'dhis2-uicore-menu'``|||
|dense|boolean|||Menu uses smaller dimensions|
|maxHeight|string|``'auto'``|||
|maxWidth|string|``'380px'``|||

### Menu

#### Usage

To use `Menu`, you can import the component from the `@dhis2/ui` library  


```js
import { Menu } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Typically `MenuItem`, `MenuDivider`, and `MenuSectionHeader`|
|className|string||||
|dataTest|string|``'dhis2-uicore-menulist'``|||
|dense|boolean|||Applies `dense` property to all child components unless already specified|

### MenuDivider

#### Usage

To use `MenuDivider`, you can import the component from the `@dhis2/ui` library  


```js
import { MenuDivider } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|className|string||||
|dataTest|string|``'dhis2-uicore-menudivider'``|||
|dense|boolean||||

### MenuItem

#### Usage

To use `MenuItem`, you can import the component from the `@dhis2/ui` library  


```js
import { MenuItem } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|active|boolean||||
|ariaLabel|string|||By default, the label prop is used for the aria-label attribute on the<br/>underlying HTML element. If this prop is defined, it will be used as the<br/>aria-label instead|
|checkbox|boolean||||
|checked|boolean||||
|chevron|boolean||||
|children|node|||Nested menu items can become submenus.<br/>See `showSubMenu` and `toggleSubMenu` props, and 'Children' demo|
|className|string||||
|dataTest|string|``'dhis2-uicore-menuitem'``|||
|dense|boolean||||
|destructive|boolean||||
|disabled|boolean||||
|href|string|||For using menu item as a link|
|icon|node|||An icon for the left side of the menu item|
|label|node|||Text in the menu item. If it's a string, will be used as aria-label|
|showSubMenu|boolean|||When true, nested menu items are shown in a Popper|
|suffix|node|||A supporting element shown at the end of the menu item|
|tabIndex|number||||
|target|string|||For using menu item as a link|
|toggleSubMenu|function|||On click, this function is called (without args)|
|value|string|||Value associated with item. Passed as an argument to onClick handler.|
|onClick|function|||Click handler called with signature `({ value: string }, event)`|

### MenuSectionHeader

#### Usage

To use `MenuSectionHeader`, you can import the component from the `@dhis2/ui` library  


```js
import { MenuSectionHeader } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|className|string||||
|dataTest|string|``'dhis2-uicore-menusectionheader'``|||
|dense|boolean||||
|hideDivider|boolean||||
|label|node||||

### Modal

#### Usage

To use `Modal`, you can import the component from the `@dhis2/ui` library  


```js
import { Modal } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-modal'``|||
|fluid|boolean||||
|hide|boolean||||
|large|custom||||
|position|custom|``'top'``|||
|small|custom||||
|onClose|function|||Callback used when the Modal closes|

### ModalActions

#### Usage

To use `ModalActions`, you can import the component from the `@dhis2/ui` library  


```js
import { ModalActions } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|dataTest|string|``'dhis2-uicore-modalactions'``|||

### ModalContent

#### Usage

To use `ModalContent`, you can import the component from the `@dhis2/ui` library  


```js
import { ModalContent } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-modalcontent'``|||

### ModalTitle

#### Usage

To use `ModalTitle`, you can import the component from the `@dhis2/ui` library  


```js
import { ModalTitle } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|dataTest|string|``'dhis2-uicore-modaltitle'``|||

### Node

#### Usage

To use `Node`, you can import the component from the `@dhis2/ui` library  


```js
import { Node } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Content below this level of the hierarchy; children are revealed when this leaf is 'open'|
|className|string||||
|component|element|||Content/label for this leaf, for example a checkbox|
|dataTest|string|``'dhis2-uicore-node'``|||
|icon|node|||A custom icon to use instead of a toggle arrow|
|open|boolean||||
|onClose|function||||
|onOpen|function||||

### NoticeBox

#### Usage

To use `NoticeBox`, you can import the component from the `@dhis2/ui` library  


```js
import { NoticeBox } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-noticebox'``|||
|dense|boolean|``false``||Uses 16px icons and tighter padding and internal spacing|
|error|custom|||Applies 'error' message styles. Mutually exclusive with the `valid` and `warning` props|
|icon|node|||Replaces the default status icon; `error`, `warning`, and `valid` still set box colors. Treated as decorative and hidden from screen readers|
|role|'note' │ 'status' │ 'alert'|``'note'``||Use `alert` for errors after a user action, e.g. a failed save, not on page load. Use `status` only if the content changes while the box is shown|
|title|string||||
|valid|custom|||Applies 'valid' message styles. Mutually exclusive with the `error` and `warning` props|
|warning|custom|||Applies 'warning' message styles. Mutually exclusive with the `error` and `valid` props|

### OrganisationUnitTreeRootError

#### Usage

To use `OrganisationUnitTreeRootError`, you can import the component from the `@dhis2/ui` library  


```js
import { OrganisationUnitTreeRootError } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|error|string||*||
|dataTest|string|``'dhis2-uiwidgets-orgunittree-error'``|||

### OrganisationUnitTreeRootLoading

#### Usage

To use `OrganisationUnitTreeRootLoading`, you can import the component from the `@dhis2/ui` library  


```js
import { OrganisationUnitTreeRootLoading } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|dataTest|string|``'dhis2-uiwidgets-orgunittree-loading'``|||

### OrganisationUnitTree

#### Usage

To use `OrganisationUnitTree`, you can import the component from the `@dhis2/ui` library  


```js
import { OrganisationUnitTree } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|roots|`string │ arrayOf(string)`||*|Root org unit ID(s)|
|onChange|function||*|Will be called with the following object:<br/>`{ id: string, displayName: string, path: string, checked: boolean, selected: string[] }`|
|autoExpandLoadingError|boolean|||When set, the error when loading children fails will be shown automatically|
|dataTest|string|``'dhis2-uiwidgets-orgunittree'``|||
|disableSelection|boolean|||When set to true, no unit can be selected|
|displayProperty|'displayName' │ 'displayShortName'|``'displayName'``||Which field to render as the org unit label. Defaults to `'displayName'`.<br/>Set to `'displayShortName'` to honour the `keyAnalysisDisplayProperty`<br/>system/user setting. The query renames the chosen field back to<br/>`displayName` internally, so consumer-facing data shape is unchanged.|
|expanded|custom||||
|filter|`arrayOf(custom)`|``[]``||All organisation units with a path that includes the provided paths will be shown.<br/>All others will not be rendered. When not provided, all org units will be shown.|
|forceReload|boolean|||When true, everything will be reloaded. In order to load it again after reloading, `forceReload` has to be set to `false` and then to `true` again|
|handleCollapse|custom||||
|handleExpand|custom||||
|highlighted|`arrayOf(custom)`|``[]``||All units provided to "highlighted" as path will be visually<br/>highlighted.<br/>Note:<br/>The d2-ui component used two props for this:<br/>* searchResults<br/>* highlightSearchResults|
|initiallyExpanded|`arrayOf(custom)`|``[]``||An array of OU paths that will be expanded automatically<br/>as soon as they are encountered.<br/>The path of an OU is the UIDs of the OU<br/>and all its parent OUs separated by slashes (/)<br/>Note: This replaces "openFirstLevel" as that's redundant|
|isUserDataViewFallback|boolean|||When provided, the 'isUserDataViewFallback' option will be sent when requesting the org units|
|renderNodeLabel|function|``defaultRenderNodeLabel``||Renders the actual node component for each leaf, can be used to<br/>customize the node. The default function just returns the node's<br/>displayName<br/><br/>Shape of the object passed to the callback:<br/>```<br/>{<br/>   label: string,<br/>   node: {<br/>     displayName: string,<br/>     id: string,<br/>     // Only provided once `loading` is false<br/>     path?: string,<br/>     // Only provided once `loading` is false<br/>     children?: Array.<{<br/>       id: string,<br/>       path: string,<br/>       displayName: string<br/>     }><br/>   },<br/>   loading: boolean,<br/>   error: string,<br/>   open: boolean,<br/>   selected: string[],<br/>   singleSelection: boolean,<br/>   disableSelection: boolean,<br/>}<br/>```|
|selected|`arrayOf(custom)`|``[]``||An array of paths of selected OUs. The path of an OU is the UIDs of the OU and all its parent OUs separated by slashes (`/`)|
|singleSelection|boolean|||When set, no checkboxes will be displayed and only the first selected path in `selected` will be highlighted|
|suppressAlphabeticalSorting|boolean|||Turns off alphabetical sorting of units|
|onChildrenLoaded|function|||Called with the children's data that was loaded|
|onCollapse|function|||Called with `{ path: string }` with the path of the parent of the level closed|
|onExpand|function|||Called with `{ path: string }` with the path of the parent of the level opened|

### Label

#### Usage

To use `Label`, you can import the component from the `@dhis2/ui` library  


```js
import { Label } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|any||*||
|dataTest|string||*||
|fullPath|string||*||
|hasChildren|boolean||*||
|loading|boolean||*||
|node|\{<br/>  "displayName": "string",<br/>  "id": "string",<br/>  "children": "number",<br/>  "path": "string"<br/>}||*||
|open|boolean||*||
|rootId|string||*||
|onChange|function||*||
|onToggleOpen|function||*||
|checked|boolean||||
|disableSelection|boolean||||
|hasSelectedDescendants|boolean||||
|highlighted|boolean||||
|selected|`arrayOf(custom)`||||
|singleSelection|boolean||||

### Pagination

#### Usage

To use `Pagination`, you can import the component from the `@dhis2/ui` library  


```js
import { Pagination } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|page|number||*||
|pageSize|number||*||
|className|string||||
|dataTest|string|``'dhis2-uiwidgets-pagination'``|||
|disabled|boolean||||
|hidePageSelect|boolean||||
|hidePageSizeSelect|boolean||||
|hidePageSummary|boolean||||
|isLastPage|boolean||||
|nextPageText|string │ function|``() => i18n.t('Next')``|||
|pageCount|number||||
|pageLength|custom||||
|pageSelectText|string │ function|``() => i18n.t('Page')``|||
|pageSizeSelectText|string │ function|``() => i18n.t('Items per page')``|||
|pageSizes|`arrayOf(string)`|``['5', '10', '20', '30', '40', '50', '75', '100']``|||
|pageSummaryText|string │ function||||
|previousPageText|string │ function|``() => i18n.t('Previous')``|||
|total|number||||
|onPageChange|function||||
|onPageSizeChange|function||||

### Popover

#### Usage

To use `Popover`, you can import the component from the `@dhis2/ui` library  


```js
import { Popover } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||*||
|arrow|boolean|``true``||Show or hide the arrow|
|className|string||||
|dataTest|string|``'dhis2-uicore-popover'``|||
|elevation|string|``elevations.popover``||Box-shadow to create appearance of elevation.  Use `elevations` constants from the UI library.|
|maxWidth|number|``360``|||
|observePopperResize|boolean||||
|observeReferenceResize|boolean||||
|placement|custom|``'top'``|||
|reference|custom|||A React ref that refers to the element the Popover should position against|
|onClickOutside|function||||

### Popper

#### Usage

To use `Popper`, you can import the component from the `@dhis2/ui` library  


```js
import { Popper } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||*|Content inside the Popper|
|className|string||||
|dataTest|string|``'dhis2-uicore-popper'``|||
|modifiers|`arrayOf(\{<br/>  "name": "string",<br/>  "options": "object"<br/>})`|``[]``||A property of the `createPopper` options. See [popper docs](https://popper.js.org/docs/v2/constructors/)|
|observePopperResize|boolean|||Makes the Popper update position when the **Popper content** changes size|
|observeReferenceResize|boolean|||Makes the Popper update position when the **reference element** changes size|
|placement|custom|``'auto'``||A property of the `createPopper` options. See [popper docs](https://popper.js.org/docs/v2/constructors/)|
|reference|custom|||A React ref, DOM node, or [virtual element](https://popper.js.org/docs/v2/virtual-elements/) for the popper to position itself against|
|strategy|'absolute' │ 'fixed'|||A property of the `createPopper` options. See [popper docs](https://popper.js.org/docs/v2/constructors/)|
|onFirstUpdate|function|||A property of the `createPopper` options. See [popper docs](https://popper.js.org/docs/v2/constructors/)|

### Radio

#### Usage

To use `Radio`, you can import the component from the `@dhis2/ui` library  


```js
import { Radio } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|checked|boolean||||
|className|string||||
|dataTest|string|``'dhis2-uicore-radio'``|||
|dense|boolean||||
|disabled|boolean||||
|error|custom|||Adds 'error' styling for feedback. Mutually exclusive with `valid` and `warning` props|
|initialFocus|boolean||||
|label|node||||
|name|string|||Name associated with this element. Passed in object to event handler functions|
|tabIndex|string||||
|valid|custom|||Adds 'valid' styling for feedback. Mutually exclusive with `error` and `warning` props|
|value|string|||Value associated with this element. Passed in object to event handler functions|
|warning|custom|||Adds 'warning' styling for feedback. Mutually exclusive with `valid` and `error` props|
|onBlur|function|||Called with the signature `({ name: string, value: string, checked: bool }, event)`|
|onChange|function|||Called with the signature `({ name: string, value: string, checked: bool }, event)`|
|onFocus|function|||Called with the signature `({ name: string, value: string, checked: bool }, event)`|
|onKeyDown|function|||Called with the signature `({ name: string, value: string, checked: bool }, event)`|

### Required

#### Usage

To use `Required`, you can import the component from the `@dhis2/ui` library  


```js
import { Required } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|dataTest|string||*||

### SegmentedControl

#### Usage

To use `SegmentedControl`, you can import the component from the `@dhis2/ui` library  


```js
import { SegmentedControl } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|options|`arrayOf(\{<br/>  "label": "string",<br/>  "value": "string",<br/>  "disabled": "boolean"<br/>})`||*|Options to populate the segmented control|
|selected|string||*|An option to select; should match the `value` property of the option to be selected|
|onChange|function||*|Called with the signature `({ value: string }, event)`|
|ariaLabel|string|||Used to provide an accessible label to a segmented control without a visible label|

### Input

#### Usage

To use `Input`, you can import the component from the `@dhis2/ui` library  


```js
import { Input } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|dataTest|string||*||
|className|string||||
|clearText|custom||||
|clearable|boolean||||
|collapseSelectionAfter|number||||
|disabled|boolean||||
|inputMaxHeight|string|``'100px'``|||
|options|node||||
|placeholder|string||||
|prefix|string||||
|selected|`arrayOf(string)`||||
|onChange|function||||

### Menu

#### Usage

To use `Menu`, you can import the component from the `@dhis2/ui` library  


```js
import { Menu } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|dataTest|string||*||
|empty|node|``''``|||
|options|node||||
|selected|`arrayOf(string)`||||
|onChange|function||||

### MultiSelect

#### Usage

To use `MultiSelect`, you can import the component from the `@dhis2/ui` library  


```js
import { MultiSelect } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|clearText|custom|||Required if `clearable` prop is `true`|
|clearable|boolean|||Adds a 'clear' option to the menu|
|collapseSelectionAfter|number|||When the number of selected items exceeds this threshold, chips are replaced with "X selected" text|
|dataTest|string|``'dhis2-uicore-multiselect'``|||
|dense|boolean||||
|disabled|boolean||||
|empty|node||||
|error|custom||||
|filterPlaceholder|string||||
|filterable|boolean|||Adds a 'filter' field to the menu|
|initialFocus|boolean||||
|inputMaxHeight|string||||
|loading|boolean||||
|loadingText|string||||
|maxHeight|string||||
|menuMaxWidth|string|||See [dropdown menu width](https://developers.dhis2.org/docs/ui/components/select#dropdown-menu-width)|
|menuMinWidth|string|||See [dropdown menu width](https://developers.dhis2.org/docs/ui/components/select#dropdown-menu-width)|
|noMatchText|custom|||Required if `filterable` prop is `true`|
|placeholder|string||||
|prefix|string||||
|selected|`arrayOf(string)`|``[]``|||
|tabIndex|string||||
|valid|custom||||
|warning|custom||||
|onBlur|function||||
|onChange|function||||
|onFocus|function||||
|onKeyDown|function||||

### MultiSelectField

#### Usage

To use `MultiSelectField`, you can import the component from the `@dhis2/ui` library  


```js
import { MultiSelectField } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Should be `MultiSelectOption` components|
|className|string||||
|clearText|string │ function|``() => i18n.t('Clear')``||Label for the button that clears selections|
|clearable|boolean|||Adds a button to the MultiSelect that clears selections when pressed|
|dataTest|string|``'dhis2-uiwidgets-multiselectfield'``|||
|dense|boolean|||Makes the MultiSelect smaller|
|disabled|boolean|||Disables the MultiSelect|
|empty|node │ function|``() => i18n.t('No data found')``||Text to display when there are no options|
|error|custom|||Adds 'error' appearance for validation feedback. Mutually exclusive with 'valid' and 'warning' props|
|filterPlaceholder|node │ function|``() => i18n.t('Type to filter options')``||Placeholder text to show in the filter field when it is empty|
|filterable|boolean|||Adds a field to filter options|
|helpText|string|||Useful guiding text to display below the MultiSelect|
|initialFocus|boolean|||Grabs initial focus on the page|
|inputMaxHeight|string|||Constrains the height of the input|
|inputWidth|string|||Sets the width of the input. Can be any valid CSS measurement|
|label|string|||Text for the label above the MultiSelect|
|loading|boolean|||Applies a loading appearance to the dropdown options|
|loadingText|string │ function|``() => i18n.t('Loading options')``||Text to display when `loading` is true|
|maxHeight|string|||Constrains height of the MultiSelect|
|menuMaxWidth|string|||See [dropdown menu width](https://developers.dhis2.org/docs/ui/components/select#dropdown-menu-width)|
|menuMinWidth|string|||See [dropdown menu width](https://developers.dhis2.org/docs/ui/components/select#dropdown-menu-width)|
|noMatchText|string │ function|``() => i18n.t('No options found')``||Text to display when there are no filter results|
|placeholder|string|||Placeholder text when the MultiSelect is empty|
|prefix|string|||Leading text to prefix selections|
|required|boolean|||Indicates that a selection is required|
|selected|`arrayOf(string)`|``[]``||Selected items in the MultiSelect (each string should refer to the item's `value` attribute)|
|tabIndex|string||||
|valid|custom|||Adds 'valid' appearance for validation feedback. Mutually exclusive with 'error' and 'warning' props|
|validationText|string|||Text to provide form validation feedback. Receives styles according to validation status|
|warning|custom|||Adds 'warning' appearance for validation feedback. Mutually exclusive with 'valid' and 'error' props|
|onBlur|function|||Called with signature `({ selected: [String] }, event)`|
|onChange|function|||Called with signature `({ selected: [String] }, event)`|
|onFocus|function|||Called with signature `({ selected: [String] }, event)`|
|onKeyDown|function|||Called with signature `({ selected: [String] }, event)`|

### MultiSelectOption

#### Usage

To use `MultiSelectOption`, you can import the component from the `@dhis2/ui` library  


```js
import { MultiSelectOption } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|label|string||*||
|value|string||*||
|active|boolean||||
|className|string||||
|dataTest|string|``'dhis2-uicore-multiselectoption'``|||
|disabled|boolean||||
|onClick|function||||

### SimpleSingleSelect

#### Usage

To use `SimpleSingleSelect`, you can import the component from the `@dhis2/ui` library  


```js
import { SimpleSingleSelect } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|name|string||*|necessary for IDs that are required for accessibility *|
|options|`arrayOf(custom)`||*|An array of options: `{ label, value, icon?, disabled?, component? }` *|
|onChange|function||*|A callback that will be called with the new value or an empty string *|
|autoFocus|boolean|``false``||Will focus the select initially *|
|className|string|``''``||Additional class names that will be applied to the root element *|
|clearText|custom|``''``||This will allow us to put an aria-label on the clear button *|
|clearable|boolean|``false``||Whether a clear button should be displayed or not *|
|dataTest|string|``'dhis2-simplesingleselect'``||A value for a `data-test` attribute on the root element *|
|dense|boolean|``false``||Renders a select with lower height *|
|disabled|boolean|``false``||Disables all interactions with the select (except focussing) *|
|empty|node|``false``||Text or component to display when there are no options *|
|error|custom|``false``||Applies 'error' appearance for validation feedback. Mutually exclusive with `warning` and `valid` props *|
|filterLabel|string|``''``||Value will be used as aria-label attribute on the filter input *|
|filterPlaceholder|string|``''``||Placeholder for the filter input *|
|filterValue|string|``''``||Value of the filter input *|
|filterable|boolean|``false``||Whether the select should display a filter input *|
|inputMaxHeight|string │ number|``''``||Max height of the container displaying the selected value *|
|labelledBy|string|``''``||Should contain the id of the element that labels the select, if applicable *|
|loading|boolean|``false``||Will show a loading indicator at the end of the options-list *|
|menuLoadingText|string|``''``||Text that will be displayed next to the loading indicator *|
|menuMaxHeight|string|``'288px'``||Allows to modify the max height of the menu *|
|menuMaxWidth|string|||See [dropdown menu width](https://developers.dhis2.org/docs/ui/components/select#dropdown-menu-width) *|
|menuMinWidth|string|||See [dropdown menu width](https://developers.dhis2.org/docs/ui/components/select#dropdown-menu-width) *|
|noMatchText|custom|``''``||String that will be displayed when the select is being filtered but the options array is empty *|
|optionComponent|elementType|``undefined``||Allows to override what's rendered inside the `button[role="option"]`.<br/>Can be overriden on an individual option basis *|
|optionUpdateStrategy|'off' │ 'polite' │ 'assertive'|``'polite'``||For a11y: How aggressively the user should be updated about changes in options *|
|placeholder|string|``''``||String to show when there's no selected option *|
|prefix|string|``''``||String that will be displayed before the label of the selected option *|
|selected|\{<br/>  "label": "string",<br/>  "value": "string"<br/>}|``{ label: '', value: '' }``|||
|tabIndex|string │ number|``'0'``||Standard HTML tab-index attribute that will be put on the combobox's root element *|
|valid|custom|``false``||Applies 'valid' appearance for validation feedback. Mutually exclusive with `warning` and `valid` props *|
|warning|custom|``false``||Applies 'warning' appearance for validation feedback. Mutually exclusive with `warning` and `valid` props *|
|onBlur|function|``() => undefined``||Will be called when the combobox is loses focus *|
|onClear|function|``() => undefined``||Will be called when the combobox is loses focus *|
|onEndReached|function|``() => undefined``||Will be called when the last option is scrolled into the visible area *|
|onFilterChange|function|``() => undefined``||Will be called when the filter value changes *|
|onFocus|function|``() => undefined``||Will be called when the combobox is being focused *|

### SimpleSingleSelectField

#### Usage

To use `SimpleSingleSelectField`, you can import the component from the `@dhis2/ui` library  


```js
import { SimpleSingleSelectField } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|label|string||*|Label displayed above the input *|
|name|string||*|necessary for IDs that are required for accessibility *|
|options|`arrayOf(custom)`||*|An array of options: `{ label, value, icon?, disabled?, component? }` *|
|onChange|function||*|A callback that will be called with the new value or an empty string *|
|autoFocus|boolean|||Will focus the select initially *|
|className|string|||Additional class names that will be applied to the root element *|
|clearText|custom|||This will allow us to put an aria-label on the clear button *|
|clearable|boolean|||Whether a clear button should be displayed or not *|
|dataTest|string|||A value for a `data-test` attribute on the root element *|
|dense|boolean|||Renders a select with lower height *|
|disabled|boolean|||Disables all interactions with the select (except focussing) *|
|empty|node|||Text or component to display when there are no options *|
|error|custom|||Applies 'error' appearance for validation feedback. Mutually exclusive with `warning` and `valid` props *|
|filterHelpText|string|||Help text that will be displayed below the input *|
|filterLabel|string|||Value will be used as aria-label attribute on the filter input *|
|filterPlaceholder|string|||Placeholder for the filter input *|
|filterValue|string|||Value of the filter input *|
|filterable|boolean|||Whether the select should display a filter input *|
|helpText|string|||Help text, displayed below the input *|
|loading|boolean|||Will show a loading indicator at the end of the options-list *|
|menuLoadingText|string|||Text that will be displayed next to the loading indicator *|
|menuMaxHeight|string|||Allows to modify the max height of the menu *|
|menuMaxWidth|string|||See [dropdown menu width](https://developers.dhis2.org/docs/ui/components/select#dropdown-menu-width) *|
|menuMinWidth|string|||See [dropdown menu width](https://developers.dhis2.org/docs/ui/components/select#dropdown-menu-width) *|
|noMatchText|custom|||String that will be displayed when the select is being filtered but the options array is empty *|
|optionComponent|elementType|||Allows to override what's rendered inside the `button[role="option"]`.<br/>Can be overriden on an individual option basis *|
|optionUpdateStrategy|'off' │ 'polite' │ 'assertive'|||For a11y: How aggressively the user should be updated about changes in options *|
|placeholder|string|||String to show when there's no value and no valueLabel *|
|prefix|string|||String that will be displayed before the label of the selected option *|
|required|boolean|||Whether a value is required or not *|
|tabIndex|string │ number|||Standard HTML tab-index attribute that will be put on the combobox's root element *|
|valid|custom|||Applies 'valid' appearance for validation feedback. Mutually exclusive with `warning` and `valid` props *|
|validationText|string|||Text shown below input when `props.error` is true *|
|value|string|||As of now, this component does not support being uncontrolled *|
|valueLabel|custom|||When the option is not in the options list (e.g. not loaded or list is<br/>filtered), but a selected value needs to be displayed, then this prop can<br/>be used to supply the text to be shown.|
|warning|custom|||Applies 'warning' appearance for validation feedback. Mutually exclusive with `warning` and `valid` props *|
|onBlur|function|||Will be called when the combobox is loses focus *|
|onEndReached|function|||Will be called when the last option is scrolled into the visible area *|
|onFilterChange|function|||Will be called when the filter value changes *|
|onFocus|function|||Will be called when the combobox is being focused *|

### Input

#### Usage

To use `Input`, you can import the component from the `@dhis2/ui` library  


```js
import { Input } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|dataTest|string||*||
|className|string||||
|clearText|custom||||
|clearable|boolean||||
|disabled|boolean||||
|inputMaxHeight|string|``'100px'``|||
|options|node||||
|placeholder|string||||
|prefix|string||||
|selected|string||||
|onChange|function||||

### Menu

#### Usage

To use `Menu`, you can import the component from the `@dhis2/ui` library  


```js
import { Menu } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|dataTest|string||*||
|empty|node|``''``|||
|handleClose|function||||
|handleFocusInput|function||||
|options|node||||
|selected|string||||
|onChange|function||||

### SingleSelect

#### Usage

To use `SingleSelect`, you can import the component from the `@dhis2/ui` library  


```js
import { SingleSelect } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|clearText|custom|||Text on button that clears selection. Required if `clearable` prop is true|
|clearable|boolean|||Adds a button to clear selection|
|dataTest|string|``'dhis2-uicore-singleselect'``|||
|dense|boolean||||
|disabled|boolean||||
|empty|node|||Text or component to display when there are no options|
|error|custom|||Applies 'error' appearance for validation feedback. Mutually exclusive with `warning` and `valid` props|
|filterPlaceholder|string||||
|filterable|boolean|||Adds a filter field to add text to filter options|
|initialFocus|boolean||||
|inputMaxHeight|string||||
|loading|boolean||||
|loadingText|string||||
|maxHeight|string||||
|menuMaxWidth|string|||See [dropdown menu width](https://developers.dhis2.org/docs/ui/components/select#dropdown-menu-width)|
|menuMinWidth|string|||See [dropdown menu width](https://developers.dhis2.org/docs/ui/components/select#dropdown-menu-width)|
|noMatchText|custom|||Text to show when filter returns no results. Required if `filterable` prop is true|
|placeholder|string||||
|prefix|string||||
|selected|string|``''``|||
|tabIndex|string||||
|valid|custom|||Applies 'valid' appearance for validation feedback. Mutually exclusive with `warning` and `error` props|
|warning|custom|||Applies 'warning' appearance for validation feedback. Mutually exclusive with `valid` and `error` props|
|onBlur|function||||
|onChange|function||||
|onFocus|function||||
|onKeyDown|function||||

### SingleSelectField

#### Usage

To use `SingleSelectField`, you can import the component from the `@dhis2/ui` library  


```js
import { SingleSelectField } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Should be `SingleSelectOption` components|
|className|string||||
|clearText|string │ function|``() => i18n.t('Clear')``||Label for the button that clears selections|
|clearable|boolean|||Adds a button to the SingleSelect that clears selections when pressed|
|dataTest|string|``'dhis2-uiwidgets-singleselectfield'``|||
|dense|boolean|||Makes the SingleSelect smaller|
|disabled|boolean|||Disables the SingleSelect|
|empty|node │ function|``() => i18n.t('No data found')``||Text to display when there are no options|
|error|custom|||Adds 'error' appearance for validation feedback. Mutually exclusive with 'valid' and 'warning' props|
|filterPlaceholder|node │ function|``() => i18n.t('Type to filter options')``||Placeholder text to show in the filter field when it is empty|
|filterable|boolean|||Adds a field to filter options|
|helpText|string|||Useful guiding text to display below the SingleSelect|
|initialFocus|boolean|||Grabs initial focus on the page|
|inputMaxHeight|string|||Constrains the height of the input|
|inputWidth|string|||Sets the width of the input. Can be any valid CSS measurement|
|label|string|||Text for the label above the SingleSelect|
|loading|boolean|||Applies a loading appearance to the dropdown options|
|loadingText|string │ function|``() => i18n.t('Loading options')``||Text to display when `loading` is true|
|maxHeight|string|||Constrains height of the SingleSelect|
|menuMaxWidth|string|||See [dropdown menu width](https://developers.dhis2.org/docs/ui/components/select#dropdown-menu-width)|
|menuMinWidth|string|||See [dropdown menu width](https://developers.dhis2.org/docs/ui/components/select#dropdown-menu-width)|
|noMatchText|string │ function|``() => i18n.t('No options found')``||Text to display when there are no filter results|
|placeholder|string|||Placeholder text when the SingleSelect is empty|
|prefix|string|||Leading text to prefix selections|
|required|boolean|||Indicates that a selection is required|
|selected|string|``''``||Selected item in the SingleSelect (the string should refer to the item's `value` attribute)|
|tabIndex|string||||
|valid|custom|||Adds 'valid' appearance for validation feedback. Mutually exclusive with 'error' and 'warning' props|
|validationText|string|||Text to provide form validation feedback. Receives styles according to validation status|
|warning|custom|||Adds 'warning' appearance for validation feedback. Mutually exclusive with 'valid' and 'error' props|
|onBlur|function|||Called with signature `({ selected: string }, event)`|
|onChange|function|||Called with signature `({ selected: string }, event)`|
|onFocus|function|||Called with signature `({ selected: string }, event)`|
|onKeyDown|function|||Called with signature `({ selected: string }, event)`|

### SingleSelectOption

#### Usage

To use `SingleSelectOption`, you can import the component from the `@dhis2/ui` library  


```js
import { SingleSelectOption } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|label|string||*||
|value|string||*||
|active|boolean||||
|className|string||||
|dataTest|string|``'dhis2-uicore-singleselectoption'``|||
|disabled|boolean||||
|onClick|function||||

### Menu

#### Usage

To use `Menu`, you can import the component from the `@dhis2/ui` library  


```js
import { Menu } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|comboBoxId|string||*||
|focussedOptionIndex|number||*||
|listBoxRef|\{<br/>  "current": "instanceOf(HTMLElement)"<br/>}||*||
|name|string||*||
|options|`arrayOf(custom)`||*||
|onChange|function||*||
|dataTest|string||||
|disabled|boolean||||
|empty|node||||
|filterValue|string||||
|hidden|boolean||||
|labelledBy|string||||
|loading|boolean||||
|loadingText|string||||
|maxHeight|string||||
|maxWidth|string||||
|minWidth|string||||
|noMatchText|string||||
|optionComponent|elementType||||
|optionUpdateStrategy|'off' │ 'polite' │ 'assertive'||||
|selectRef|instanceOf(HTMLElement)||||
|selectedValue|string||||
|onBlur|function||||
|onClose|function||||
|onEndReached|function||||

### SelectorBar

#### Usage

To use `SelectorBar`, you can import the component from the `@dhis2/ui` library  


```js
import { SelectorBar } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|any||*||
|additionalContent|any||||
|ariaLabel|string||||
|className|string||||
|dataTest|string|``'dhis2-ui-selectorbar'``|||
|disableClearSelections|boolean||||
|onClearSelectionClick|function||||

### SelectorBarItem

#### Usage

To use `SelectorBarItem`, you can import the component from the `@dhis2/ui` library  


```js
import { SelectorBarItem } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|label|string||*||
|children|any||||
|className|string||||
|dataTest|string|``'dhis2-ui-selectorbaritem'``|||
|disabled|boolean||||
|displayOnly|boolean||||
|noValueMessage|string||||
|open|boolean||||
|setOpen|function||||
|value|string||||
|onClearSelectionClick|function||||

### SharingDialog

#### Usage

To use `SharingDialog`, you can import the component from the `@dhis2/ui` library  


```js
import { SharingDialog } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|id|string||*|The id of the object to share|
|type|DIALOG_TYPES_LIST||*|The type of object to share|
|cascadeDashboardSharing|boolean|``true``||Whether to show the tabbed sharing interface for applying cascade sharing of dashboard items|
|dataSharing|boolean|``false``||Whether to expose the ability to set data sharing (in addition to metadata sharing)|
|dataTest|string|``'dhis2-uicore-sharingdialog'``|||
|initialSharingSettings|\{<br/>  "allowPublic": "boolean",<br/>  "groups": "objectOf",<br/>  "name": "string",<br/>  "public": "\\{<br/>  \"data\": \"import {\\n    ACCESS_NONE,\\n    ACCESS_VIEW_ONLY,\\n    ACCESS_VIEW_AND_EDIT,\\n    DIALOG_TYPES_LIST,\\n} from './constants.js' │ import {\\n    ACCESS_NONE,\\n    ACCESS_VIEW_ONLY,\\n    ACCESS_VIEW_AND_EDIT,\\n    DIALOG_TYPES_LIST,\\n} from './constants.js' │ import {\\n    ACCESS_NONE,\\n    ACCESS_VIEW_ONLY,\\n    ACCESS_VIEW_AND_EDIT,\\n    DIALOG_TYPES_LIST,\\n} from './constants.js'\",<br/>  \"metadata\": \"import {\\n    ACCESS_NONE,\\n    ACCESS_VIEW_ONLY,\\n    ACCESS_VIEW_AND_EDIT,\\n    DIALOG_TYPES_LIST,\\n} from './constants.js' │ import {\\n    ACCESS_NONE,\\n    ACCESS_VIEW_ONLY,\\n    ACCESS_VIEW_AND_EDIT,\\n    DIALOG_TYPES_LIST,\\n} from './constants.js' │ import {\\n    ACCESS_NONE,\\n    ACCESS_VIEW_ONLY,\\n    ACCESS_VIEW_AND_EDIT,\\n    DIALOG_TYPES_LIST,\\n} from './constants.js'\"<br/>} │ import {\n    ACCESS_NONE,\n    ACCESS_VIEW_ONLY,\n    ACCESS_VIEW_AND_EDIT,\n    DIALOG_TYPES_LIST,\n} from './constants.js' │ import {\n    ACCESS_NONE,\n    ACCESS_VIEW_ONLY,\n    ACCESS_VIEW_AND_EDIT,\n    DIALOG_TYPES_LIST,\n} from './constants.js' │ import {\n    ACCESS_NONE,\n    ACCESS_VIEW_ONLY,\n    ACCESS_VIEW_AND_EDIT,\n    DIALOG_TYPES_LIST,\n} from './constants.js'",<br/>  "users": "objectOf"<br/>}|``{
    name: '',
    allowPublic: true,
    public: { data: ACCESS_NONE, metadata: ACCESS_NONE },
    groups: [],
    users: [],
}``||Used to seed the component with data to show whilst loading|
|metadataSharing|boolean|``true``|||
|preventUsersFromRemovingMetadataWriteAccess|boolean|``false``||Whether to disallow users from removing their metadata write access|
|onClose|function|``() => {}``|||
|onError|function|``() => {}``|||
|onSave|function|``() => {}``|||

### Modal

#### Usage

To use `Modal`, you can import the component from the `@dhis2/ui` library  


```js
import { Modal } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||*||
|dataTest|string|``'dhis2-uicore-sharingdialog-modal'``|||
|name|string||||
|onClose|function||||

### Switch

#### Usage

To use `Switch`, you can import the component from the `@dhis2/ui` library  


```js
import { Switch } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|aria-label|string|||Sets an aria-label attribute on the input|
|checked|boolean|``false``|||
|className|string||||
|dataTest|string|``'dhis2-uicore-switch'``|||
|dense|boolean|||Makes the switch smaller for information-dense layouts|
|disabled|boolean|||Disables the switch|
|error|custom|||Applies 'error' styles for validation feedback. Mutually exclusive with `valid` and `warning` prop types|
|initialFocus|boolean|||Grab initial focus on the page|
|label|node|||Label for the switch. Can be a string or an element, for example an image|
|name|string|||Name associated with the switch. Passed to event handlers in object|
|role|string|``'switch'``||Sets a role attribute on the input|
|tabIndex|string||||
|valid|custom|||Applies 'valid' styles for validation feedback. Mutually exclusive with `error` and `warning` prop types|
|value|string|||Value associated with the switch. Passed to event handlers in object|
|warning|custom|||Applies 'warning' styles for validation feedback. Mutually exclusive with `valid` and `error` prop types|
|onBlur|function|||Called with signature `({ name: string, value: string, checked: bool }, event)`|
|onChange|function|||Called with signature `({ name: string, value: string, checked: bool }, event)`|
|onFocus|function|||Called with signature `({ name: string, value: string, checked: bool }, event)`|
|onKeyDown|function|||Called with signature `({ name: string, value: string, checked: bool }, event)`|

### SwitchField

#### Usage

To use `SwitchField`, you can import the component from the `@dhis2/ui` library  


```js
import { SwitchField } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|checked|boolean||||
|className|string||||
|dataTest|string|``'dhis2-uiwidgets-switchfield'``|||
|dense|boolean|||Smaller dimensions for information-dense layouts|
|disabled|boolean|||Disables the switch|
|error|custom|||Applies 'error' styling to switch and validation text for feedback. Mutually exclusive with `warning` and `valid` props|
|helpText|string|||Useful instructions for the user|
|initialFocus|boolean||||
|label|node|||Labels the switch|
|name|string|||Name associate with the switch. Passed in object as argument to event handlers|
|required|boolean|||Adds an asterisk to indicate this field is required|
|tabIndex|string||||
|valid|custom|||Applies 'valid' styling to switch and validation text for feedback. Mutually exclusive with `warning` and `error` props|
|validationText|string|||Adds text below the switch to provide validation feedback. Acquires styles from `valid`, `warning` and `error` statuses|
|value|string|||Value associated with the switch. Passed in object as argument to event handlers|
|warning|custom|||Applies 'warning' styling to switch and validation text for feedback. Mutually exclusive with `valid` and `error` props|
|onBlur|function|||Called with signature `({ name: string, value: string, checked: bool }, event)`|
|onChange|function|||Called with signature `({ name: string, value: string, checked: bool }, event)`|
|onFocus|function|||Called with signature `({ name: string, value: string, checked: bool }, event)`|
|onKeyDown|function|||Called with signature `({ name: string, value: string, checked: bool }, event)`|

### Tab

#### Usage

To use `Tab`, you can import the component from the `@dhis2/ui` library  


```js
import { Tab } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-tab'``|||
|disabled|boolean||||
|icon|element||||
|selected|boolean|||Indicates this tab is selected|
|onClick|function|||Called with the signature `({}, event)`|

### TabBar

#### Usage

To use `TabBar`, you can import the component from the `@dhis2/ui` library  


```js
import { TabBar } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-tabbar'``|||
|fixed|boolean|||Fixed tabs fill the width of their container. If false (i.e. fluid), tabs take up an amount of space defined by the tab name. Fluid tabs should be used most of the time.|
|scrollable|boolean|||Enables horizontal scrolling for many tabs that don't fit the width of the container|

### DataTableCell

#### Usage

To use `DataTableCell`, you can import the component from the `@dhis2/ui` library  


```js
import { DataTableCell } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|active|boolean|||To toggle border color, for example for editing|
|align|'left' │ 'center' │ 'right'|``'left'``|||
|backgroundColor|string|||Sets background color of the cell. Disables dynamic background colors from active, hover, and selected states|
|bordered|boolean||||
|children|node||||
|className|string||||
|colSpan|string||||
|dataTest|string|``'dhis2-uicore-datatablecell'``|||
|error|custom|||Mutually exclusive with muted and valid|
|fixed|boolean|||When true a TableHeaderCell with sticky positioning will be rendered|
|large|boolean||||
|left|custom|``'auto'``||Required when fixed|
|muted|custom|||Mutually exclusive with error and valid|
|role|string||||
|rowSpan|string||||
|scope|string||||
|staticStyle|boolean|||Surpress hover and active event styles|
|tag|'td' │ 'th'|||Render a TableDataCell or TableHeaderCell respectively|
|valid|custom|||Mutually exclusive with error and muted|
|width|custom|``'auto'``||Required when fixed|
|onClick|function||||

### DataTable

#### Usage

To use `DataTable`, you can import the component from the `@dhis2/ui` library  


```js
import { DataTable } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Should be `<DataTableHead>`, `<DataTableBody>`, and `<DataTableFoot>` components|
|className|string||||
|dataTest|string|``'dhis2-uicore-datatable'``|||
|layout|'auto' │ 'fixed' │ 'initial' │ 'inherit'|``'auto'``||Sets the `datatable-layout` property. Switching to `fixed` can prevent style<br/>issues when dealing with a datatable with multiple frozen columns or when dealing<br/>with filter elements in the datatable headers.|
|role|string||||
|scrollHeight|string|||Sets max-height of scrollbox|
|scrollWidth|string|||Sets max-width of scrollbox|
|width|string|``'100%'``||Sets the `width` property. Providing an explicit width can prevent style<br/>issues when dealing with horizontally scrolling datatables with a fixed layout.|

### StackedTableBody

#### Usage

To use `StackedTableBody`, you can import the component from the `@dhis2/ui` library  


```js
import { StackedTableBody } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-stackedtablebody'``|||

### StackedTableCellHead

#### Usage

To use `StackedTableCellHead`, you can import the component from the `@dhis2/ui` library  


```js
import { StackedTableCellHead } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|string|``''``|||
|className|string||||
|colSpan|string||||
|dataTest|string|``'dhis2-uicore-stackedtablecellhead'``|||
|rowSpan|string||||

### StackedTableCell

#### Usage

To use `StackedTableCell`, you can import the component from the `@dhis2/ui` library  


```js
import { StackedTableCell } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|colSpan|string||||
|column|number||||
|dataTest|string|``'dhis2-uicore-stackedtablecell'``|||
|headerLabels|`arrayOf(string)`|``[]``|||
|hideTitle|boolean||||
|rowSpan|string||||
|title|string||||

### StackedTableFoot

#### Usage

To use `StackedTableFoot`, you can import the component from the `@dhis2/ui` library  


```js
import { StackedTableFoot } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-stackedtablefoot'``|||

### StackedTableHead

#### Usage

To use `StackedTableHead`, you can import the component from the `@dhis2/ui` library  


```js
import { StackedTableHead } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-stackedtablehead'``|||

### StackedTableRowHead

#### Usage

To use `StackedTableRowHead`, you can import the component from the `@dhis2/ui` library  


```js
import { StackedTableRowHead } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-stackedtablerowhead'``|||

### StackedTableRow

#### Usage

To use `StackedTableRow`, you can import the component from the `@dhis2/ui` library  


```js
import { StackedTableRow } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-stackedtablerow'``|||

### StackedTable

#### Usage

To use `StackedTable`, you can import the component from the `@dhis2/ui` library  


```js
import { StackedTable } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-stackedtable'``|||
|headerLabels|`arrayOf(string)`|||Labels for columns. Use an empty string for a column without a header.|

### Table

#### Usage

To use `Table`, you can import the component from the `@dhis2/ui` library  


```js
import { Table } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||*||
|className|string||||
|dataTest|string||||

### TableBody

#### Usage

To use `TableBody`, you can import the component from the `@dhis2/ui` library  


```js
import { TableBody } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Should be `<TableRow>` components|
|className|string||||
|dataTest|string|``'dhis2-uicore-tablebody'``|||
|role|string||||

### TableCellHead

#### Usage

To use `TableCellHead`, you can import the component from the `@dhis2/ui` library  


```js
import { TableCellHead } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|colSpan|string||||
|dataTest|string|``'dhis2-uicore-tablecellhead'``|||
|dense|boolean|||Uses less padding and height for information-dense layouts|
|role|string||||
|rowSpan|string||||

### TableCell

#### Usage

To use `TableCell`, you can import the component from the `@dhis2/ui` library  


```js
import { TableCell } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node||||
|className|string||||
|colSpan|string||||
|dataTest|string|``'dhis2-uicore-tablecell'``|||
|dense|boolean|||Usees less padding and height for information-dense layouts|
|role|string||||
|rowSpan|string||||

### TableFoot

#### Usage

To use `TableFoot`, you can import the component from the `@dhis2/ui` library  


```js
import { TableFoot } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Should be `<TableRow>` components|
|className|string||||
|dataTest|string|``'dhis2-uicore-tablefoot'``|||
|role|string||||

### TableHead

#### Usage

To use `TableHead`, you can import the component from the `@dhis2/ui` library  


```js
import { TableHead } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Should be `<TableRowHead>` components|
|className|string||||
|dataTest|string|``'dhis2-uicore-tablehead'``|||
|role|string||||

### TableRowHead

#### Usage

To use `TableRowHead`, you can import the component from the `@dhis2/ui` library  


```js
import { TableRowHead } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Should be `<TableCellHead>` components|
|className|string||||
|dataTest|string|``'dhis2-uicore-tablerowhead'``|||
|role|string||||
|suppressZebraStriping|boolean|||Disables the default row striping for this row|

### TableRow

#### Usage

To use `TableRow`, you can import the component from the `@dhis2/ui` library  


```js
import { TableRow } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Should be `<TableCell>` or `<TableCellHead>` components|
|className|string||||
|dataTest|string|``'dhis2-uicore-tablerow'``|||
|role|string||||
|suppressZebraStriping|boolean|||Disables the default row striping for this row|

### Table

#### Usage

To use `Table`, you can import the component from the `@dhis2/ui` library  


```js
import { Table } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Should be `<TableHead>`, `<TableBody>`, and `<TableFoot>` components|
|className|string||||
|dataTest|string|``'dhis2-uicore-table'``|||
|role|string||||
|suppressZebraStriping|boolean|||Remove the default striping on alternating rows|

### DataTableColumnHeader

#### Usage

To use `DataTableColumnHeader`, you can import the component from the `@dhis2/ui` library  


```js
import { DataTableColumnHeader } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|align|'left' │ 'center' │ 'right'||||
|children|node||||
|className|string||||
|colSpan|string||||
|dataTest|string|``'dhis2-uicore-datatablecellhead'``|||
|filter|custom|||The filter element (JSX), required when onFilterIconClick or showFilter are present|
|fixed|boolean||||
|large|boolean||||
|left|custom|||Left or top required when fixed|
|name|string|||Can be used to match a column with a property name|
|role|string||||
|rowSpan|string||||
|scope|string||||
|showFilter|custom||||
|sortDirection|custom||||
|sortIconTitle|string||||
|top|custom|||Left or top required when fixed|
|width|string||||
|onFilterIconClick|custom||||
|onSortIconClick|custom|||Sort icon click callback with `nextSortDirection` and `name` in payload|

### DataTableRow

#### Usage

To use `DataTableRow`, you can import the component from the `@dhis2/ui` library  


```js
import { DataTableRow } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Should be `<DataTableCell>` or `<DataTableCellHead>` components|
|className|string||||
|dataTest|string|``'dhis2-uicore-datatablerow'``|||
|draggable|boolean|||Renders and additional table cell with drag icon and applies draggable styles|
|expandableContent|custom|||This content will be rendered into an additional row with fullwidth cell and the presence of this prop will display an additional table cell with expand icon|
|expanded|boolean|||Toggles expand icon (up/down) and expandable content visibility|
|role|string||||
|selected|boolean|||Adds a green background color|
|onExpandToggle|custom|||Callback for expand icon cell clicks|

### TableBody

#### Usage

To use `TableBody`, you can import the component from the `@dhis2/ui` library  


```js
import { TableBody } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Should be `<TableRow>` components|
|className|string||||
|dataTest|string|``'dhis2-uicore-tablebody'``|||
|loading|boolean||||
|role|string||||

### TableFoot

#### Usage

To use `TableFoot`, you can import the component from the `@dhis2/ui` library  


```js
import { TableFoot } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Should be `<TableRow>` components|
|className|string||||
|dataTest|string|``'dhis2-uicore-tablefoot'``|||
|role|string||||

### TableHead

#### Usage

To use `TableHead`, you can import the component from the `@dhis2/ui` library  


```js
import { TableHead } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Should be `<TableRowHead>` components|
|className|string||||
|dataTest|string||||
|role|string||||

### TableRow

#### Usage

To use `TableRow`, you can import the component from the `@dhis2/ui` library  


```js
import { TableRow } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node|||Should be `<TableDataCell>` or `<TableDataCellHead>` components|
|className|string||||
|dataTest|string|``'dhis2-uicore-tablerow'``|||
|draggable|boolean|||Applies draggable cursor styles|
|role|string||||
|selected|boolean|||Sets a selected (teal) background color|

### Table

#### Usage

To use `Table`, you can import the component from the `@dhis2/ui` library  


```js
import { Table } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|borderless|boolean|||Removes border from the table|
|children|node|||Should be `<TableHead>`, `<TableBody>`, and `<TableFoot>` components|
|className|string||||
|dataTest|string|``'dhis2-uicore-table'``|||
|layout|'auto' │ 'fixed' │ 'initial' │ 'inherit'|``'auto'``||Sets the `table-layout` property. Switching to `fixed` can prevent style<br/>issues when dealing with a table with multiple frozen columns or when dealing<br/>with filter elements in the table headers.|
|role|string||||
|width|string|``'100%'``||Sets the `width` property. Providing an explicit width can prevent style<br/>issues when dealing with horizontally scrolling tables with a fixed layout.|

### Tag

#### Usage

To use `Tag`, you can import the component from the `@dhis2/ui` library  


```js
import { Tag } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|bold|boolean|||Use bold tags where it is important that the tag is seen by the user in an information dense interface. Bold tags should be reserved for edge cases and not overused.|
|children|node||||
|className|string||||
|dataTest|string|``'dhis2-uicore-tag'``|||
|icon|node|||Tags can contain icons. Use icons where they will help users easily identify the content of the tag. Tags must have a text label and cannot display only an icon.|
|maxWidth|string|``'240px'``|||
|negative|custom|||Red 'negative' tags imply an error or a problem. `neutral`, `positive`, and `negative` are mutually exclusive props|
|neutral|custom|||Blue 'neutral' tags are used when a tag _could_ have valid or error status but is currently neutral. `neutral`, `positive`, and `negative` are mutually exclusive props|
|positive|custom|||Green 'valid' tags should be used to indicate validity or success. `neutral`, `positive`, and `negative` are mutually exclusive props|

### TextArea

#### Usage

To use `TextArea`, you can import the component from the `@dhis2/ui` library  


```js
import { TextArea } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|autoGrow|boolean|||Grow the text area in response to overflow instead of adding a scroll bar|
|className|string||||
|dataTest|string|``'dhis2-uicore-textarea'``|||
|dense|boolean|||Compact mode|
|disabled|boolean|||Disables the textarea and makes in non-interactive|
|error|custom|||Applies 'error' styles for validation feedback. Mutually exclusive with `valid` and `warning` props|
|initialFocus|boolean|||Grabs initial focus on the page|
|loading|boolean|||Adds a loading spinner|
|name|string|||Name associated with the text area. Passed in object argument to event handlers.|
|placeholder|string|||Placeholder text for an empty textarea|
|readOnly|boolean|||Makes the textarea read-only|
|resize|'none' │ 'both' │ 'horizontal' │ 'vertical'|``'vertical'``||[Resize property](https://developer.mozilla.org/en-US/docs/Web/CSS/resize) for the textarea element|
|rows|number|``4``||Initial height of the textarea, in lines of text|
|tabIndex|string||||
|valid|custom|||Applies 'valid' styles for validation feedback. Mutually exclusive with `warning` and `error` props|
|value|string|||Value in the textarea. Can be used to control component (recommended). Passed in object argument to event handlers.|
|warning|custom|||Applies 'warning' styles for validation feedback. Mutually exclusive with `valid` and `error` props|
|width|string|``'100%'``||Width of the text area. Can be any valid CSS measurement|
|onBlur|function|||Called with signature `({ name: string, value: string }, event)`|
|onChange|function|||Called with signature `({ name: string, value: string }, event)`|
|onFocus|function|||Called with signature `({ name: string, value: string }, event)`|
|onKeyDown|function|||Called with signature `({ name: string, value: string }, event)`|

### TextAreaField

#### Usage

To use `TextAreaField`, you can import the component from the `@dhis2/ui` library  


```js
import { TextAreaField } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|autoGrow|boolean|||Grow the text area in response to overflow instead of adding a scroll bar|
|className|string||||
|dataTest|string|``'dhis2-uiwidgets-textareafield'``|||
|dense|boolean|||Compact mode|
|disabled|boolean|||Disables the textarea and makes in non-interactive|
|error|custom|||Applies 'error' styles for validation feedback. Mutually exclusive with `valid` and `warning` props|
|helpText|string|||Adds useful help text below the textarea|
|initialFocus|boolean|||Grabs initial focus on the page|
|inputWidth|string|||Sets the width of the textarea. Minimum 220px. Any valid CSS measurement can be used|
|label|string|||Labels the textarea|
|loading|boolean|||Adds a loading spinner|
|name|string|||Name associated with the text area. Passed in object argument to event handlers.|
|placeholder|string|||Placeholder text for an empty textarea|
|readOnly|boolean|||Makes the textarea read-only|
|required|boolean|||Adds an asterisk to the label to indicate this field is required|
|resize|'none' │ 'both' │ 'horizontal' │ 'vertical'|``'vertical'``||[Resize property](https://developer.mozilla.org/en-US/docs/Web/CSS/resize) for the textarea element|
|rows|number|``4``||Initial height of the textarea, in lines of text|
|tabIndex|string||||
|valid|custom|||Applies 'valid' styles for validation feedback. Mutually exclusive with `warning` and `error` props|
|validationText|string|||Validation text below the textarea to provide validation feedback. Changes appearance depending on validation status|
|value|string|||Value in the textarea. Can be used to control component (recommended). Passed in object argument to event handlers.|
|warning|custom|||Applies 'warning' styles for validation feedback. Mutually exclusive with `valid` and `error` props|
|onBlur|function|||Called with signature `({ name: string, value: string }, event)`|
|onChange|function|||Called with signature `({ name: string, value: string }, event)`|
|onFocus|function|||Called with signature `({ name: string, value: string }, event)`|
|onKeyDown|function|||Called with signature `({ name: string, value: string }, event)`|

### Tooltip

#### Usage

To use `Tooltip`, you can import the component from the `@dhis2/ui` library  


```js
import { Tooltip } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|children|node │ function|||If child is a function, it's called with `{ onMouseOver, onMouseOut, ref }` args to apply to a reference element. If child is a node, it is wrapped in a `span` with the appropriate attributes and handlers.|
|className|string||||
|closeDelay|number|``200``||Time (in ms) until tooltip closes after mouse out|
|content|node|||Content to display when the tooltip is open|
|dataTest|string|``'dhis2-uicore-tooltip'``|||
|maxWidth|number|``300``||Max width of the tooltip in px|
|openDelay|number|``200``||Time (in ms) until tooltip open after mouse over|
|placement|'top' │ 'right' │ 'bottom' │ 'left'|``'top'``||Where to place the tooltip relative to its reference|

### TransferOption

#### Usage

To use `TransferOption`, you can import the component from the `@dhis2/ui` library  


```js
import { TransferOption } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|label|node||*||
|value|string||*||
|className|string||||
|dataTest|string|``'dhis2-uicore-transferoption'``|||
|disabled|boolean||||
|highlighted|boolean||||
|onClick|function||||
|onDoubleClick|function||||

### Transfer

#### Usage

To use `Transfer`, you can import the component from the `@dhis2/ui` library  


```js
import { Transfer } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|options|`arrayOf(\{<br/>  "label": "string",<br/>  "value": "string",<br/>  "disabled": "boolean"<br/>})`||*||
|onChange|function||*||
|addAllText|string||||
|addIndividualText|string||||
|className|string||||
|dataTest|string|``'dhis2-uicore-transfer'``|||
|disabled|boolean||||
|enableOrderChange|boolean||||
|filterCallback|function|``defaultFilterCallback``|||
|filterCallbackPicked|function|``defaultFilterCallback``|||
|filterLabel|string||||
|filterLabelPicked|string||||
|filterPlaceholder|string||||
|filterPlaceholderPicked|string||||
|filterable|boolean||||
|filterablePicked|boolean||||
|height|string|``'240px'``|||
|hideFilterInput|boolean||||
|hideFilterInputPicked|boolean||||
|initialSearchTerm|string|``''``|||
|initialSearchTermPicked|string|``''``|||
|leftFooter|node||||
|leftHeader|node||||
|loading|boolean||||
|loadingPicked|boolean||||
|maxSelections|number|``Infinity``|||
|optionsWidth|string|``'320px'``|||
|removeAllText|string||||
|removeIndividualText|string||||
|renderOption|function|``(option) => <TransferOption {...option} />``|||
|rightFooter|node||||
|rightHeader|node||||
|searchTerm|string||||
|searchTermPicked|string||||
|selected|`arrayOf(string)`|``[]``|||
|selectedEmptyComponent|node||||
|selectedOptionsLookup|objectOf|``{}``||To be used in scenarios where selected options may not be present<br/>in the options array. Like when having options that lazy load or can<br/>be filtered async.|
|selectedWidth|string|``'320px'``|||
|sourceEmptyPlaceholder|node||||
|onEndReached|function||||
|onEndReachedPicked|function||||
|onFilterChange|function||||
|onFilterChangePicked|function||||

### UserAvatar

#### Usage

To use `UserAvatar`, you can import the component from the `@dhis2/ui` library  


```js
import { UserAvatar } from '@dhis2/ui'
```


#### Props

|Name|Type|Default|Required|Description|
|---|---|---|---|---|
|name|string||*||
|ariaLabel|string||||
|avatarId|string||||
|className|string||||
|dataTest|string|``'dhis2-uicore-useravatar'``|||
|extralarge|custom||||
|extrasmall|custom||||
|large|custom||||
|medium|custom||||
|small|custom||||
