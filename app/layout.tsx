import './globals.css';

export const metadata = {
  title: 'News Summoner',
  description: 'ニュースをアバターが読み上げ、現実空間でも聞けるニュースサマリー',
};

export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>
        {children}
        <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-10 text-sm leading-relaxed text-neutral-300">
          <section className="mb-10">
            <h2 className="mb-3 text-xl font-bold text-white">News Summonerについて</h2>
            <p className="mb-3">News Summoner（ニュースサモナー）は、最新のニュースをAIが要約し、3Dアバターが音声と吹き出しで読み上げるXRニュースサービスです。ニュースのタイトルを選ぶだけで、記事の要点をアバターが声で伝えてくれるので、通勤中や家事の合間など、手や目が離せない場面でもニュースを「聞いて」把握できます。要約は短く分かりやすくまとめられており、詳しく知りたい言葉や背景があれば、その場でアバターに話しかけて質問することもできます。</p>
            <p className="mb-3">読み上げの舞台は画面の中だけではありません。「現実空間」モードを使えば、スマートフォンのカメラを通して目の前の空間にアバターを呼び出し、AR（拡張現実）でニュースを聞くことができます。また、その日に報じられたニュースをもとにした4択クイズ「ニュースクイズ」も用意しており、遊びながら時事に触れられます。アプリのインストールは不要で、Webブラウザからそのまま利用できます。</p>
            <p>店舗・施設・自治体向けには、デジタルサイネージ向けプランも提供しています。店頭や待合スペースの画面にAIアバターを常駐させ、ニュースや地域の話題の読み上げに加えて、アンケートやクイズで来場者が参加できる仕掛けを届けることができます。</p>
          </section>
          <section className="mb-10">
            <h2 className="mb-3 text-xl font-bold text-white">使い方</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>ニュース一覧から気になるタイトルをタップすると、AIが要約した記事をアバターが読み上げます。</li>
              <li>「連続再生」を押すと、複数のニュースを続けて聞くことができます。</li>
              <li>分からない言葉やもっと知りたい点があれば、「話す」ボタンからアバターに質問できます。</li>
              <li>「現実空間」ボタンを押すと、カメラ越しの空間にアバターが現れて読み上げます（AR対応ブラウザが必要です）。</li>
              <li>ニュースクイズは画面内のリンクまたは「/play」ページから遊べます。ライフは3つ、連続正解でボーナスが付きます。</li>
            </ul>
          </section>
          <section className="mb-10">
            <h2 className="mb-3 text-xl font-bold text-white">どんな人向けか</h2>
            <p>忙しくてニュースを読む時間が取りにくい人、長文を読むのが負担に感じる人、子どもと一緒にニュースに触れたい家庭、そして店頭や施設の画面を「見るだけ」から「参加できる」ものに変えたい店舗・自治体の運用担当者に向けたサービスです。音声で聞けるため、移動中・作業中・待ち時間といった細切れの時間をニュース時間に変えられます。</p>
          </section>
          <section>
            <h2 className="mb-3 text-xl font-bold text-white">よくある質問</h2>
            <div className="mb-4">
              <h3 className="font-bold text-white">利用に料金はかかりますか？</h3>
              <p>トップページでのニュース読み上げは無料で利用できます。店舗・自治体向けのデジタルサイネージ版は、月額1,980円からの有料プランです。詳しくはサイネージ向けページ（/business）をご覧ください。</p>
            </div>
            <div className="mb-4">
              <h3 className="font-bold text-white">アプリのインストールは必要ですか？</h3>
              <p>必要ありません。スマートフォンやパソコンのWebブラウザで開くだけで利用できます。AR表示には対応ブラウザとカメラの許可が必要です。</p>
            </div>
            <div className="mb-4">
              <h3 className="font-bold text-white">どんなニュースが読み上げられますか？</h3>
              <p>その時々の最新ニュースをAIが要約して読み上げます。タイトル一覧から興味のある記事を選ぶほか、連続再生でまとめて聞くこともできます。</p>
            </div>
            <div className="mb-4">
              <h3 className="font-bold text-white">アバターに質問するとはどういうことですか？</h3>
              <p>読み上げを聞いて分からなかった言葉や背景について、「話す」機能からその場で質問できます。アバターが会話形式で答えるので、ニュースの理解を深めながら聞き進められます。</p>
            </div>
            <div>
              <h3 className="font-bold text-white">店舗のサイネージで使うにはどうすればいいですか？</h3>
              <p>サイネージ向けページ（/business）からお申し込みいただけます。ニュース読み上げに加え、アンケートやクイズなど来場者が参加できるコンテンツを配信できます。</p>
            </div>
          </section>
        </div>
      </body>
    </html>
  );
}
