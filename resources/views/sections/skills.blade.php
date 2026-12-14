<section id="skills" class="skills-section">
  <h2>Hard Skills</h2>
  <div class="skills-grid hard-skills">
    @foreach ($hardSkills as $index => $skill)
      <div
        class="skill-card reveal-card"
        style="--reveal-delay: {{ $index * 100 }}ms;"
      >
        @include('sections.partials.skill-icon', ['key' => $skill->icon_key, 'color' => $skill->color])
        <p>{{ $skill->name }}</p>
      </div>
    @endforeach
  </div>

  <h2>Soft Skills</h2>
  <div class="skills-grid soft-skills">
    @foreach ($softSkills as $index => $skill)
      <div
        class="skill-card reveal-card"
        style="--reveal-delay: {{ $index * 100 }}ms;"
      >
        @include('sections.partials.skill-icon', ['key' => $skill->icon_key, 'color' => $skill->color])
        <p>{{ $skill->name }}</p>
      </div>
    @endforeach
  </div>
</section>
