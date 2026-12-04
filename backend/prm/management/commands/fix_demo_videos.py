"""Reemplaza los videos locales de la demo por URLs públicas de YouTube.

Los cursos sembrados antes de este cambio apuntan a `/uploads/videos/*.mp4`,
archivos que no se distribuyen con el proyecto. Este comando es idempotente y
se ejecuta en cada deploy para que la demo funcione sin archivos locales.
"""

from django.core.management.base import BaseCommand

from prm.models import CourseVideo

SAMPLE_VIDEOS = [
    "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    "https://www.youtube.com/watch?v=M7lc1UVf-VE",
    "https://www.youtube.com/watch?v=ScMzIvxBSi4",
]


class Command(BaseCommand):
    help = "Reemplaza videos /uploads/videos/*.mp4 por URLs de YouTube de ejemplo."

    def handle(self, *args, **options):
        videos = CourseVideo.objects.filter(
            video_url__startswith="/uploads/videos/"
        ).order_by("id")

        updated = 0
        for index, video in enumerate(videos):
            video.video_url = SAMPLE_VIDEOS[index % len(SAMPLE_VIDEOS)]
            video.save(update_fields=["video_url"])
            updated += 1

        self.stdout.write(
            self.style.SUCCESS(f"Videos de demo actualizados: {updated}")
        )
