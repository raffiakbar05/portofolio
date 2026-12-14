<?php

namespace App\Http\Controllers;

use App\Models\Education;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use Illuminate\View\View;

class PortfolioController extends Controller
{
    public function index(): View
    {
        $educations = Education::orderBy('sort_order')->get();
        $hardSkills = Skill::where('type', 'hard')->orderBy('sort_order')->get();
        $softSkills = Skill::where('type', 'soft')->orderBy('sort_order')->get();
        $experiences = Experience::orderBy('sort_order')->get();
        $projects = Project::where('featured', true)->orderBy('sort_order')->get();

        return view('portfolio', compact(
            'educations',
            'hardSkills',
            'softSkills',
            'experiences',
            'projects'
        ));
    }
}
