from django.db import models


class Score(models.Model):
    player_name = models.CharField(max_length=30)
    level = models.PositiveIntegerField()  # longest digit sequence they got right
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-level', 'created_at']

    def __str__(self):
        return f"{self.player_name} - {self.level}"