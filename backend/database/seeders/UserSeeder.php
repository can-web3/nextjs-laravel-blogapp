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
        $admins = [
            [
                'username' => 'Admin1',
                'email' => 'admin@gmail.com',
                'password' => bcrypt('admin1'),
                'role' => 'admin'
            ]
        ];

        User::insert($admins);

        $users = [
            [
                'username' => 'User1',
                'email' => 'user1@gmail.com',
                'password' => bcrypt('user1')
            ],
            [
                'username' => 'User2',
                'email' => 'user2@gmail.com',
                'password' => bcrypt('user2')
            ]
        ];

        User::insert($users);
    }
}
