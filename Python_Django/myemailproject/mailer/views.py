from django.core.mail import EmailMessage
from django.shortcuts import render
from .forms import EmailForm

def send_email_view(request):
    if request.method == 'POST':
        form = EmailForm(request.POST, request.FILES)
        if form.is_valid():
            sender = form.cleaned_data['sender_email']
            to = [form.cleaned_data['receiver_email']]
            cc = form.cleaned_data.get('cc_email')
            if cc:
                cc_list = [email.strip() for email in cc.split(',') if email.strip()]
                to.extend(cc_list)

            subject = form.cleaned_data['subject']
            body = form.cleaned_data['body']

            email = EmailMessage(subject, body, sender, to)
            attachments = request.FILES.getlist('attachments')
            for f in attachments:
                email.attach(f.name, f.read(), f.content_type)
            email.send()

            return render(request, 'mailer/sent.html', {
                'to': [form.cleaned_data['receiver_email']],
                'cc': cc_list if cc else None
            })
    else:
        form = EmailForm()
    return render(request, 'mailer/send_email.html', {'form': form})
