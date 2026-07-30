<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = [
            [
                'name' => 'Admin',
                'email' => 'admin@webtech.id',
                'password' => bcrypt('admin'),
                'is_admin' => true,
            ], 
            [
                'name' => 'John Doe',
                'email' => 'user1@webtech.id',
                'password' => bcrypt('user'),
                'is_admin' => false,
            ],
            [
                'name' => 'Richard Roe',
                'email' => 'user2@webtech.id',
                'password' => bcrypt('user'),
                'is_admin' => false,
            ],
            [
                'name' => 'Jane Poe',
                'email' => 'user3@webtech.id',
                'password' => bcrypt('user'),
                'is_admin' => false,
            ],
            [
                'name' => 'Joe Khawi',
                'email' => 'user4@webtech.id',
                'password' => bcrypt('user'),
                'is_admin' => false,
            ],
            [
                'name' => 'Prabu Woe',
                'email' => 'user5@webtech.id',
                'password' => bcrypt('user'),
                'is_admin' => false,
            ],
            [
                'name' => 'Purba Yang',
                'email' => 'user6@webtech.id',
                'password' => bcrypt('user'),
                'is_admin' => false,
            ],
        ];
        foreach($users as $user) {
            User::create($user);
        }
    }
}
