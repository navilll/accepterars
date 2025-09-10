<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Carbon;
use App\Notifications\NewJobsWaitingNotification;

class InactiveApplicants extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:notify-inactive-applicants';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Sent to freelancers who haven’t applied to any job in the last 15 days.';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $cutoff = Carbon::now()->subDays(15);

        $users = User::whereDate('created_at', '<=', $cutoff)
            ->whereDoesntHave('ApplyJobs', function ($query) use ($cutoff) {
                $query->where('created_at', '>=', $cutoff);
            })
            ->get();


        foreach ($users as $user) {
            $user->notify(new NewJobsWaitingNotification()); // null job
        }

        $this->info("Notified {$users->count()} inactive Applicants.");
    }
}
