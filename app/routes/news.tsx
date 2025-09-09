import "../newsCss.scss";

export default function News() {
  return (
    <>
     

     <div className="main__wrapper">
  <main>
    <h1>The Codepen Times</h1>
    <aside>
      <div>
        <div className="issue">Issue #1</div>
        <div className="date">Tuesday, 26 May, 2020</div>
        <div className="edition">Two memes Edition</div>
      </div>
    </aside>

    <h2 className="title--large main-title">
      Woman spends too much time on Codepens despite advice; no plans to stop
    </h2>

    <div className="main-text multi-column">
      <p>
        Sometimes, Internet users land themselves in an uncommon situation where an app or website can be used for both work and personal situations. Well, a young front-end designer was spending up to 13 hours on the site, Codepen for work and her hobby, which unfortunately, is also coding.
      </p>
      <p>
        The designer, whose work includes a <em>To-Do Terrarium</em>, clarified, "Well, I didn't <em>have</em> to use it for work but it was already part of my workflow. It just made sense as it was more efficient." The biggest issue, she said, is that she would hop on Codepen for work, but would get distracted by pens made by others in the community for unexpectedly long periods of time, which then causes her to spend even more time on the site.
      </p>
      <p>
        "I mean, that's terrible right?" she asked. Codepen, which brands itself as the best place to build, test, and discover front-end code, has declined to comment at this time.
      </p>
    </div>

    <a className="terrarium" href="https://codepen.io/oliviale/full/oNXJgEM" target="_blank">
      <figure>
        <img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/567707/showcase-terrarium.jpg" />
        <figcaption>A to-do list that grows succulents when you've completed a task</figcaption>
      </figure>
    </a>

    <a className="item-with-image plan span--2 long--2" href="https://codepen.io/oliviale/full/moLrBq" target="_blank">
      <img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/567707/showcase-floorplan.jpg" />
      <h4>Can you get inspired to make your own floor plans?</h4>
      <div className="multi-column">
        <p>
          Making a floor Plan with CSS Grid? Talk about using the wrong tool for the job. But I guess this is what happens when someone isn't happy with any of the floor plans found on Pinterest; she'll start making her own for the eventual home that she will never own...
        </p>
      </div>
    </a>

    <a className="hogwarts" href="https://codepen.io/oliviale/full/MZZYyO" target="_blank">
      <div className="hogwarts__title">50% Off Hogwarts Express tickets</div>
      <div className="hogwarts__image">
        <span>Limited time offer</span>
        <img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/567707/showcase-hogwarts.svg" />
      </div>
    </a>

    <a className="item-with-image pasta with-border" href="https://codepen.io/oliviale/full/zYvxXWw" target="_blank">
      <h4>A pasta menu</h4>
      <p>
        Everybody loves pasta. It's impossible to not love them, so here are 15 recipes, served with GSAP...
      </p>
    </a>

    <a className="item-with-image magazine with-border" href="https://codepen.io/oliviale/full/GRKQoKM" target="_blank">
      <h4>Marvel at a magazine</h4>
      <p>A tribute to cool superhero movies. Took 45 hours to build!</p>
    </a>

    <a className="item-with-image style" href="https://codepen.io/collection/XJyNPm" target="_blank">
      <h4>Let's adopt, don't shop.</h4>
      <p>
        Explore a style guide and various layouts for a pet adoption site in the
        <em>Style Guide</em> collection...
      </p>
    </a>

    <a className="item-with-image toggles" href="https://codepen.io/oliviale/full/xxboXzo" target="_blank">
      <img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/567707/showcase-toggle.gif" />
      <h4>Toggles</h4>
      <p>Eight playful toggles to toggle on and off for fun.</p>
    </a>

    <a className="menu" href="https://codepen.io/oliviale/full/LYYrKMV" target="_blank">
      <figure>
        <img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/567707/showcase-menu.jpg" />
        <figcaption>See the new and improved menu for Toasty!</figcaption>
      </figure>
    </a>

    <a className="social" href="https://codepen.io/oliviale/full/QWjjrZX" target="_blank">
      <img className="social__image" src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/567707/showcase-social.gif" />
      <div className="social__subtitle">World News</div>
      <div className="social__content">
        Looks like Covid-19 is gonna be around for a while — wear a mask!
      </div>
    </a>

    <div className="item-with-image cssgrid-collection">
      <a className="cssgrid-collection__image" href="https://codepen.io/collection/DQvYpQ" target="_blank">
        <img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/567707/showcase-co-grid.jpg" />
      </a>
      <div className="cssgrid-collection__content">
        <h4>
          <a href="https://codepen.io/collection/DQvYpQ" target="_blank">
            More CSS Grid things like this one. Shelves, coupons and more!
          </a>
        </h4>
        <div className="multi-column-3">
          <p>
            Get your fill of more CSS Grid items in this collection. The hidden gems include
            <a href="https://codepen.io/oliviale/full/wbyVWr" target="_blank">Pac-Man layout</a> and
            <a href="https://codepen.io/oliviale/full/qggOog" target="_blank">Bathroom tiles</a>. There's even
            <a href="https://codepen.io/oliviale/full/GPXozx" target="_blank">recipe layouts</a>,
            <a href="https://codepen.io/oliviale/full/pqoEoJ" target="_blank">product catalogs</a>, and
            <a href="https://codepen.io/oliviale/full/XyqQYL" target="_blank">style guide palettes</a>.
          </p>
        </div>
      </div>
    </div>

    <div className="sidebar">
      <h3 className="title--big">Hot this month</h3>

      <a className="codepen-item pie" href="https://codepen.io/oliviale/full/BaovGmg" target="_blank">
        <img className="pie__image" src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/567707/showcase-pie.jpg" />
        <div className="pie__subtitle">Food</div>
        <div className="pie__content">
          <h4>Pies for everyone!</h4>
          <p>No man is left behind. Infinite pie from one div and a background.</p>
        </div>
      </a>

      <a className="sidebar-item captcha" href="https://codepen.io/oliviale/full/RwWdNRd" target="_blank">
        <h5>Frustrated designer runs amok with Captcha ideas</h5>
        <p>
          From Tic Tac Toe to meme-based questions — a different take on web captchas.
        </p>
      </a>

      <a className="sidebar-item slack-ui with-border" href="https://codepen.io/oliviale/full/GRpvNBa" target="_blank">
        <h5>Slack UI gets reverse engineered</h5>
        <p>
          A CodePen showcase using Slack-like UI. Inception-level demo.
        </p>
      </a>

      <a className="workout" href="https://codepen.io/oliviale/full/RwWKybY" target="_blank">
        <div className="workout__image">
          <img src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/567707/showcase-workout.jpg" alt="Workout" />
        </div>
        <div className="workout__blurb">Always failing to keep track of your workouts?</div>
        <div className="workout__title">Use this tool!</div>
      </a>
    </div>
  </main>
</div>




    </>
  );
}












// 659. Kandua  -- 16
// পশ্চিম শ্রীনাথদী, পূর্ব শ্রীনাথদী, নিজ বাজিতপুর, গাজিরচর, নয়া কান্দি, দত্তকেন্দুয়া, উত্তর কালাগাছিয়া, চৌহদ্দী, বাহাদুরপুর, পশ্চিম কলাগাছিয়া, ঘটকচর, দত্ত হাট, খাগদাহ, উত্তর কাউয়াকুড়ি, পূর্ব কলাগাছিয়া, মাঠিভাংগা
// 660. Mastofapur  -- 18
// ওয়াহেদপুর, নারায়নপুর, আবদুল্লাপুর, জিন্নতপুর, শিবনগর, কানিবিল, টানচারা, বুড়ির পাড়, সৈয়দপুর, নোয়াকান্দি, পুটিয়াপাড়া, রাজাপুর, হাদিপুর, মাছুয়া বাদ, খালপাড়, সুবিল, পশ্চিম পোমকাড়া, রাঘবপুর
// 661. Dudkhali  -- 11
// বোয়ালিয়া, বলশা, চন্ডিবর্দি, পূর্ব হাউসদি, এওজ, মধ্য হাউসদি, পাতিলাদি,উত্তর দুধখালি,  সিকদারকান্দি, বড় কান্দি, হাউসদি দূর্গাবার্দি
// 662. Kalikapur  -- 10
// পশ্চিম চর নাচনা, বলাইর চর, পুর্ব চর নাচনা, চর নাচনা, ছোট দুধখালি, হোসনাবাদ, গৌরবর্দ্দি, পূর্ব কালিকাপুর, পশ্চিম কালিকাপুর, দক্ষিণ দুধখালি
// 663. Chilarchar  -- 6
// আউলিয়াপুর, চর লক্ষ্মীপুর, ছিলার চর, লক্ষ্মীপুর, পশ্চিম রঘুরামপুর, পূর্ব রঘুরামপুর
// 664. Panchkhola  -- 6
// ১। পাঁচখোলা, ২। উত্তর পাঁচখোলা, ৩। জাজিরা, ৪। চরকালিকাপুর, ৫। জাফরাবাদ , ৬। মহিষেরচর,
// 665. Ghatmajhi  -- 20
// ঘটমাঝি, উত্তর ঝিকরহাটি, ঝিকরহাটি, খামারবাড়ী, দেবরাজ, বাহেরান্দী, ফুকুচিয়া, গৈদী, ভদ্রখোলা, আমড়াতলা, কুন্তিপাড়া, ছয়না, কুকরাইল, রামরানাদিয়া, হাজিরহাওলা, পূর্ব চিড়াইপাড়া, উত্তর চিড়াইপাড়া, ঠাকুরদী, চিড়াইপাড়া, করদী
// 666. Jhaoudi  -- 18
// আজিতুল্লাহ পাড়া, কুলপদ্বী, বাহের মাদ্রা, মোবারকদী, বাহেরদী, পশ্চিম মাদ্রা, বণিকপাড়া, পশ্চিম টুভিয়া, ব্রামন্দী, পূর্ব মাদ্রা, গুহপাড়া, পূর্ব টুভিয়া, হোগলপাতিয়া, সৈদারবালী, জয়নারসের হাউজদী, উত্তর বোতলা, ঝাউদি, কালাইমারা
// 667. Khoajpur  -- 9
// খোয়াজপুর, চরগোবিন্দপুর, পখিরা, রাজারচর, কোলচরী, নিজগ্রাম, চরখোয়াজপুর, সাবেকগোবিন্দপুর, মধ্যচক
// 668. Rasti  -- 8
// পশ্চিম হাজরাপুর, পূর্ব হাজরাপুর, পুটিয়া, রুপরিয়া, চরমুগরিয়া, লক্ষীগঞ্জ, পশ্চিম রাস্তি, পুর্ব রাস্তি
// 669. Dhurail  -- 8
// চাষার, ইটখোলা বাজিতপুর, চর বাজিতপুর, দক্ষিণ বিরাংগল, খালাসিকান্দি, সরদারকান্দি, দামের চর, দামের চর
// ------------------------------
// 72. Shibchar -- 19
// ------------------------------
// 670. Shibchar  -- 4
// চরশ্যামাইল, পূর্ব চরশ্যামাইল, পশ্চিম চরশ্যামাইল, উত্তর চরশ্যামাইল
// 671. Ditiyakhando  -- 19
// ওয়াহেদপুর, শিবনগর, নারায়নপুর, কানিবিল, আব্দুল্লাহপুর, টানচারা, জিন্নতপুর, বুড়িরপাড়, রামনগর, সৈয়দপুর, নোয়াকান্দি, হাদিপুর, পুটিয়াপাড়া, মাছুয়াবাদ, রাজাপুর, খালপাড়, সুবিল, পশ্চিম পোমকাড়া, রাঘবপুর
// 672. Nilokhe  -- 8
// বাঘমারা, দক্ষিণ চর কামার কান্দি, উওর কামারকান্দি, পশ্চিম কামারকান্দি, ছোট গোসাইদিয়া, বড় গোসাইদিয়া, পশ্চিম নিলখী, সরদার মামুদের চর
// 673. Bandarkhola  --- 19
// ওয়াহেদপুর, শিবনগর, নারায়নপুর, কানিবিল, আব্দুল্লাহপুর, টানচারা, জিন্নতপুর, বুড়িরপাড়, রামনগর, সৈয়দপুর, নোয়াকান্দি, হাদিপুর, পুটিয়াপাড়া, মাছুয়াবাদ, রাজাপুর, খালপাড়, সুবিল, পশ্চিম পোমকাড়া, রাঘবপুর
// 674. Charjanazat  -- 18
// কাদির হাওলাদার কান্দি, মনরদ্দিন বেপারী কান্দি, ভুলু চৌধুরী কান্দি, বশির শেখের কান্দি, ফজলু সরকার কান্দি, মজিদ সরকার কান্দি, ছাবের মিনার কান্দি, সাহেদালী শেখের কান্দি, আলাউদ্দিন সরকার কান্দি, খোয়াজ ঢালী কান্দি, দলিলউদ্দিন সরকার কান্দি, কুটি শেখের কান্দি, তাহের হাওলাদার কান্দি, কনাই সরকার কান্দি, বাছের হাওলাদার কান্দি, আজিজ সরকার কান্দি, জয়নাল সরকার কান্দি, আহম্মদ মাদবর কান্দি
// 675. Madbarerchar  -- 9
// সাড়ে এগার রশি, সাড়ে বিশ রশি, মাদবরেরচর, ডাইয়ারচর, শিকদারকান্দি, উত্তর বাখরেরকান্দি, বাখরেরকান্দি, ছলু বেপারীরকান্দি, মোল্লাকান্দি
// 676. Panchar  -- 19
// গোয়ালকান্দা, পাঁচ্চর, বাহেরচর, দক্ষিনকান্দি, বড় বাহাদুরপুর, বাহাদুরপুর, কেরানীবাট, ঢালীকান্দী, হোগলারমাঠ ঢালীকান্দি, মাঝি কান্দি, ব্যাঙচড়া, হাজীপুর, ছোট বাহাদুরপুর, খানাকান্দি, বড়দোয়ালী, শিকদারকান্দি, সোনাপট্টি, রঘুনাথপুর, পাঁচ্চর বন্দরখোলা
// 677. Sannasirchar  -- 26
// রাজার চর মালের কান্দি, রাজার চর গোবিন্দ মাদবর কান্দি, রাজার চর মাদবর কান্দি, রাজার চর মোল্লা কান্দি, রাজার চর উকিল কান্দি, রাজার চর ফরাজি কান্দি, রাজার চর মৌলভী কান্দি, রাজার চর আজগর হাওলাদার কান্দি, রাজার চর শরিফ কান্দি, রাজার চর পাচু হাওলাদার কান্দি, রাজার চর কাজি কান্দি, রাজার চর মৃধা কান্দি, উত্তর পাট কান্দা, পাট কান্দা, দলিলউদ্দিন মুন্সির কান্দি, পাচু মাদবর কান্দি, মধু মৃধার কান্দি, পুর্ব সন্যাসীরচর, খলিফা কান্দি, দৌলতপুর, বিশাই মৃধার কান্দি, আনিজদ্দিন মোল্লার কান্দি, আদুখার কান্দি, সন্যাসীরচর, চর গুপ্তের কান্দি, খাসচর বাচামারা
// 678. Kathalbari  -- 58
// হাজী ইয়াছিন মোল্লার কান্দি, ওসমান খার কান্দি, হাজী মোন্তাজদ্দিন মুন্সী কান্দি, হাজী সাবের আলী বেপারী কান্দি, মৌ. আ. করিম হাওলাদার কান্দি, মতি ফকিরের কান্দি, আকবর শিকদার কান্দি, আবুল হোসেন হাওলাদার কান্দি, আমিনুদ্দিন হাজী কান্দি, ছৈজদ্দিন হাজীর কান্দি, হাজী মুনছের খার কান্দি, হাজী কুদ্দুস বেপারী কান্দি, আ. রব বেপারী কান্দি, আমিনউদ্দিন বেপারী কান্দি, আলতাফ হোসেন বেপারী কান্দি, হাজী ছাবের আলী বেপারী কান্দি, হাজী কাশেম বেপারী কান্দি, কাজিমউদ্দিন শিকদার কান্দি, আ. লতিফ বেপারী কান্দি, আ. খালেক বেপারী কান্দি, হাজী লেদু চকিদার কান্দি, মনরুদ্দিন হাজী কান্দি, দেওয়ান কান্দি, বাবু মোল্যার কান্দি, বাবুরালূ মল্লিক কান্দি, হাজী ওমর আলী বেপারী কান্দি, গোলাপ শিকদার কান্দি, হাজী মদন মোড়ল কান্দি, আলাউদ্দিন (আলম) ফকির কান্দি, আবুল হাসেম ফকির কান্দি, হাজী জববার হাওলাদার কান্দি, ওসমান বেপারী কান্দি, বয়াতি কান্দি, নৈমুদ্দিন মুন্সী কান্দি, মহরালী মাদবর কান্দি, আদম ফকির কান্দি, হাজী জমিরউদ্দিন মুন্সী কান্দি, রহমালী ফকির কান্দি, বিশাই চোকদার কান্দি, কাশেম মুন্সীর চর কান্দি, ছলিমুদ্দিন চৌকিদার কান্দি, তোতা মিয়া বেপারী কান্দি, আ. আজিজ ফকির কান্দি, হাজী কাচাই খার কান্দি, আইনুদ্দিন হাওলাদার কান্দি, আ. কাদের খান কান্দি, ঢালী কান্দি, ফকির কান্দি
// 679. Kutubpur  -- 57
// জাহের ফকির কান্দি, করিম হাওলাদার কান্দি, আ: মজিদ ফকির কান্দি, আ: রহমান শিকদার কান্দি, হাজী কালু বাইয়ার কান্দি, হদু মোল্যার কান্দি, হদু মোল্যার চর কান্দি, মশালচী কান্দি, আ: জব্বার সিকদার কান্দি, সামসুদ্দিন মৌলভী কান্দি, হাজী ইমানউদ্দিন বেপারী কান্দি, ঘরামী কান্দি, ছৈজদ্দিন মাদবর কান্দি, ফাজিল মোল্যার কান্দি, কাচারী কান্দি, তাহের ফকির কান্দি, লালু বেপারী কান্দি, আইজদ্দিন মোড়ল কান্দি, রহমান কাজীর কান্দি, আকন কান্দি, হাসেম ঢালীর কান্দি, ইমানউদ্দিন মাদবর কান্দি, ইউসুফ মাঝির কান্দি, ছনু খলিফার কান্দি, আ: রহমান বেপারী কান্দি, জৈনদ্দিন বেপারী কান্দি, হাচেন মাদবর কান্দি, ফজলুল করিম বেপারী কান্দি, সিটু মুন্সীর কান্দি, মিঠু পুনাই হাজীর কান্দি, হাজী চেরাগ আলী খলিফা কান্দি, হাজী আইনদ্দিন মাদবর কান্দি, মৌ: আ: করিম শিকদার কান্দি, মফিজউদ্দিন মোড়ল কান্দি, জমাদ্দার কান্দি, রহমান মোল্যা কান্দি, তাইজদ্দিন হাজীর কান্দি, হাজী মনরদ্দিন বেপারী কান্দি, ইমানউদ্দিন মাদবর কান্দি, হাজী কালু মুন্সীর কান্দি, আবেদালী মুন্সীর কান্দি, ছবদের ফকির কান্দি, হাকিমালী হাওলাদার কান্দি, তাহের মল্লিক কান্দি, শহরালী মাদবর কান্দি, জাহের মাদবর কান্দি, হোসেন খলিফার কান্দি, আদেল মুন্সীর কান্দি, আইনদ্দিন মোল্যার কান্দি, সেরাজদ্দিন মাস্টার কান্দি, মজিদ মুন্সীর কান্দি, চারু মাদবর কান্দি, বাবুরালী মাদবর কান্দি, আর্শেদ তালুকদার কান্দি, জবেদালী হাজীর কান্দি, মৌ: ছকলদ্দিন গাছির কান্দি
// 680. Kadirpur  -- 34
// কাদির মুন্সীর চর কান্দি, কাচাই মাদবর কান্দি, মজিদ ফকিরের কান্দি, পবন মোড়লের চর কান্দি, তাহের আকনের কান্দি, চর গাছি কান্দি, গাছি কান্দি, ছিটু মোড়লের কান্দি, কাদির মুন্সীর কান্দি, কালু বেপারীর কান্দি, হুজ্জুতালী বেপারীর কান্দি, তাহের ফকিরে কান্দি, ইয়াছিন হাজীর কান্দি, ইউসুফ বেপারীর কান্দি, ইয়াছিন হাজীর কান্দি, মজিদ বেপারীর কান্দি, চোকদার কান্দি, হাজী ওহাব বেপারীর কান্দি, মানিক মাষ্টার কান্দি, মেছের মোল্লার কান্দি, সোনা মিয়া মাদরব কান্দি, অখিল উদ্দিন মুন্সীর কান্দি, সফি হাওলাদর কান্দি, ডিগ্রীর চর, সিকিমালী মাদবর কান্দি, মৃধা কান্দি, ইসমাইল বেপারীর কান্দি, ছৈজদ্দিন বেপারীর কান্দি, ফকির কান্দি, অহেদালী মাদরব কান্দি, রাড়ী কান্দি, ঘরামী কান্দি, ইউসুব ঢালীর কান্দি
// 681. Vhandarikandi  -- 44
// ভান্ডারীকান্দি, আলেম হাওলাদার কান্দি, ফৈজদ্দিন খানের কান্দি, কারিকর কান্দি, ঢালি কান্দি, নুরুদ্দিন হাওলাদারের কান্দি, মজিদ খালাসীর কান্দি, গৌড়া কান্দি, বেপারী কান্দি, টেংরামারী, আঃ রশিদ মাতবরের কান্দি, হানিফা মাদবরের কন্দি, খালেক হাওলাদার কান্দি, আফসের মাদবরের কান্দি, জহুরুদ্দিন হাওলাদার কান্দি, হিন্দু কান্দি, ইয়াসিন সরদারের কান্দি, পশ্চিম ক্রোকচর, চোকদার কান্দি, হুকুমালী হাওলাদার কান্দি, সুবান্দি সরদারের কান্দি, দরানী কন্দি, মমিন মাস্টারের কান্দি, জব্বার সরদারের কান্দি, মুন্সী কান্দি, ঘরামী কান্দি, দক্ষিণ ক্রোকচর, গফুর মুন্সীর কান্দি, শেহের ঘরামীর কান্দি, আমজেদ হাওলাদার কান্দি, আমির হোসেন মাস্টারের কান্দি, মৌলবী কান্দি, চর ভদ্রাসন, মাদবর কান্দি, জলিমন সরদারের কান্দি, মকদম খালাসীর কান্দি, এন্তাজদ্দিন মাদবরের কান্দি, নেছার শিকদার কান্দি, কুলু কান্দি, বালা কান্দি, ক্রোকচর, ছবদেব খালাসীর কান্দি, বিশাই ধনীর কান্দি, বিনাই মাতবরের কান্দি
// 682. Bahertala South  --
// 683. Baheratala North  --
// 684. Baskandi  -- 9
// দক্ষিণ বাঁশকান্দি, পশ্চিম বাশকান্দি, উত্তর বাশকান্দি, পঞ্চগ্রাম, শেখপুর, বাজিতপুর, পূর্ব মির্জা, মির্জারচর মুন্সি কান্দি, মির্জারচর বেপারী কান্দি
// 685. Umedpur  -- 18
// চর কাচিকাটা, পশ্চিম কাচিকাটা, পূর্ব কাচিকাটা, কুমের পাড়, সাতভাগিয়া, কমলাপুর, চর কমলাপুর, সাবেক কমলাপুর, যোগদাহের মাঠ, রামরায়ের কান্দি, চর রামরায়ের কান্দি, আলেপুর, কাবিলপুর, উমেদপুর, ডিক্রীর চর, নলচিড়া, মহনপুর, কদমতলী
// 686. Vhadrasion  -- 19
// খান কান্দি, পাল পাড়া, সাহা পাড়া, কারিগর কান্দি/তাতীপাড়া, নুরু মাষ্টার কান্দি, হামেদ মাদবরের কান্দি, নডু বেপারী কান্দি, নোয়াই হাজীর কান্দি, রাড়ী কান্দি, মাদবর কান্দি, ক্ষিতিশ সরদার কান্দি, মোল্লা কান্দি, তালুকদার কান্দি, দাস পাড়া, খালাসী কান্দি, মিনা কান্দি, চরপাড়া, পাট কান্দি, তাহের মাদবরের কান্দি
// 687. Shiruail  -- 9
// উৎরাইল, সাদেকাবাদ, দক্ষিণ চর তাজপুর, শোলাপুর, শিরুয়াইল, পশ্চিম কাকৈর, চর কাকৈর, চর শ্যামাইল, পূর্ব কাকৈর
// 688. Dattapara 
// ------------------------------
// 73. Kalkini -- 14
// ------------------------------
// 689. Alinagar  
// 690. Baligram  
// 691. Basgari  
// 692. Chardoulatkhan  
// 693. Dashar  
// 694. Enayetnagor  
// 695. Gopalpur  
// 696. Koyaria  
// 697. Kazibakai  
// 698. Laxmipur  
// 699. Nabogram  
// 700. Ramjanpur  
// 701. Shahebrampur  
// 702. Shikarmongol  
// ------------------------------
// 74. Rajoir -- 11
// ------------------------------
// 703. Haridasdi-mahendrodi  
// 704. Kadambari  
// 705. Bajitpur  
// 706. Amgram  
// 707. Rajoir  
// 708. Khaliya  
// 709. Ishibpur  
// 710. Badarpasa  
// 711. Kabirajpur  
// 712. Hosenpur  
// 713. Paikpara  
// ------------------------------
// 75. Dasar -- 0
// ------------------------------
// ------------------------------