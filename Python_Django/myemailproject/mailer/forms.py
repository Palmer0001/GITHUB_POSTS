from django import forms

class MultiFileInput(forms.ClearableFileInput):
    allow_multiple_selected = True

class EmailForm(forms.Form):
    sender_email = forms.EmailField(label="Sender Email")
    receiver_email = forms.EmailField(label="Receiver Email")
    cc_email = forms.CharField(label="CC", required=False, help_text="Separate multiple emails with commas")
    subject = forms.CharField(max_length=255)
    body = forms.CharField(widget=forms.Textarea)
    attachments = forms.FileField(widget=MultiFileInput(attrs={'multiple': True}), required=False)
