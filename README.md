# Business Inquiry Form UI Upgrade

Runnable recreation of the uploaded 12.9-second screen recording.

## Run locally
No build tools or dependencies are required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000

## Included
- Basic inquiry form: Company Email, How Can We Help You? textarea and Submit button.
- Premium inquiry form: dark glass-style inputs, envelope/message icons, floating labels, blue/cyan/purple gradient border and Send button.
- Premium message character counter, maximum 300 characters.
- Native email and required-field validation.
- Responsive layout and reduced-motion support.
- Submission feedback is local demo only.

## Source code details readable in the video
The visible HTML panel includes:
- `<form class="form-card premium-form">`
- `.premium-field textarea-field`
- `.field-icon`
- `textarea id="premium-message" placeholder=" " maxlength="300"`
- `label` text `How Can We Help You?`
- `.char-count`
- `button class="premium-submit" type="submit"`

The visible JavaScript uses `#premium-message`, `#message-count`, an `input` event listener, and updates the counter with `message.value.length`.

The visible CSS includes:
```css
.premium-field input, .premium-field textarea {
  border: 1px solid #626666;
  border-radius: 11px;
  color: #f5f5f5;
}

.premium-field .textarea-field {
  padding-bottom: 25px;
}

.premium-field input:focus + label,
.premium-field input:not(:placeholder-shown) + label,
.premium-field textarea:focus + label,
.premium-field textarea:not(:placeholder-shown) + label {
  top: -10px;
  left: 15px;
  color: #80A6FF;
  font-size: 12px;
}
```
Some original code characters are too small to read perfectly, so this project preserves readable source details and provides a complete working implementation for the remaining parts. This is not a byte-for-byte transcription. There is no backend, email delivery, or CRM integration connected.
