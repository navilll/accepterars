<?php

namespace App\Notifications;

use App\Models\User;
use App\Models\JobPost;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;

class JobApplicationNotification extends Notification
{
    use Queueable;

    protected $job;
    protected $applicant;

    public function __construct(JobPost $job, User $applicant)
    {
        $this->job = $job;
        $this->applicant = $applicant;
    }

    public function via($notifiable)
    {
        return ['database'];
    }

    public function toDatabase($notifiable)
    {
        return [
            'title' => 'New Job Application',
            'job_id' => $this->job->id,
            'applicant_id' => $this->applicant->id,
            'message' => "{$this->applicant->name} has applied for the job: {$this->job->title}",
        ];
    }
}
