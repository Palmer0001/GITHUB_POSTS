from django.test import TestCase
from django.core.files.uploadedfile import SimpleUploadedFile
from django.urls import reverse

class EmailSendTest(TestCase):
    def test_send_email(self):
        url = reverse('send_email')
        file = SimpleUploadedFile("test.txt", b"hello world", content_type="text/plain")
        data = {
            'sender_email': 'palmer.ngale01@yahoo.com',
            'receiver_email': 'palmer.pa123@gmail.com',
            'cc_email': '',
            'subject': 'Test email',
            'body': 'Body'
        }
        response = self.client.post(url, data, files={'attachments': file})
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Email successfully sent')
