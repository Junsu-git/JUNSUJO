const t="assignment-01",n="자바 람다 · 14개 단원 최종 학습 노트 | 조준수 포트폴리오",e="기존 학습 기록과 후반 단원 보완 노트 · 약 1시간 복습 단위",o="ASSIGNMENT 01 / FINAL DOCUMENT · 2026.11.19",d="자바 람다 · 14개 단원 최종 학습 노트",c="기존 학습 기록과 후반 단원 보완 노트 · 약 1시간 복습 단위",a=[{id:"growth",label:"정리 결과"},{id:"overview",label:"단원별 현황"},{id:"basics",label:"1~8단원"},{id:"notes",label:"9~14단원"},{id:"example",label:"통합 예제"},{id:"takeaways",label:"최종 회고"},{id:"sources",label:"참고 자료"}],r=null,s=`<section class="learning-growth-card editorial-body" id="growth">
<h2>1. 핵심 요약과 학습 기준</h2>
<p><strong>람다 표현식과 메서드 참조는 코드를 짧게 줄이는 문법이 아니라, &#39;동작을 값처럼 전달하고 책임을 분리하는 설계 도구&#39;입니다.</strong> 각 단원마다 대상 타입, 변수 캡처 규칙, 예외 처리 경계를 명확히 설명할 수 있도록 14개 단원 노트를 정리했습니다. Unity C#의 델리게이트·이벤트 구조와 비교할 수 있으나, 두 언어의 문법과 캡처 규칙은 분리해 다룹니다.</p>
<ul>
<li><strong>문서 상태</strong>: 14개 단원 노트 작성 완료 / 2026-11-19 마감.</li>
<li><strong>단원별 복습 구성</strong>: 개념 정리 15분 → 예제 분석 30분 → 선택 기준 요약 15분 (총 약 60분 단위).</li>
<li><strong>문서 구성</strong>: 1–8단원 기존 핵심 기록(누적 300분 별도 보존)과 9–14단원 심화 노트·통합 예제.</li>
</ul>
</section>
<section class="content-section editorial-body" id="overview">
<h2>2. 단원별 정리 현황</h2>
<p>도서 『자바 람다 배우기』 목차를 기준으로 14개 단원의 노트를 완성했습니다. 아래 완료 상태는 <strong>노트 작성 및 예제 정리 완료</strong> 기준입니다.</p>
<div class="table-scroll" tabindex="0" role="region" aria-label="단원별 현황 표"><table>
<thead>
<tr>
<th>단원</th>
<th>주제</th>
<th>정리 이력</th>
<th>학습 분량</th>
<th>핵심 학습 목표</th>
</tr>
</thead>
<tbody><tr>
<td>01</td>
<td>모던 자바로의 길</td>
<td>기존 9/11</td>
<td>기존 5분</td>
<td>동작을 인자로 전달하는 문법의 필요성</td>
</tr>
<tr>
<td>02</td>
<td>모던 자바의 기능들</td>
<td>기존 9/12</td>
<td>기존 5분</td>
<td>람다·함수형 인터페이스·스트림 역할 구분</td>
</tr>
<tr>
<td>03</td>
<td>함수형 프로그래밍의 배경</td>
<td>기존 9/13</td>
<td>기존 5분</td>
<td>입력·출력 중심의 작은 동작 조합 관점</td>
</tr>
<tr>
<td>04</td>
<td>익명 클래스와 람다</td>
<td>기존 9/14</td>
<td>기존 40분</td>
<td><code>this</code> 바인딩과 스코프 차이 비교</td>
</tr>
<tr>
<td>05</td>
<td>람다 기본 문법</td>
<td>기존 9/15</td>
<td>기존 120분</td>
<td>인자·화살표·표현식/블록 본문 구분</td>
</tr>
<tr>
<td>06</td>
<td>함수형 인터페이스</td>
<td>기존 9/16</td>
<td>기존 20분</td>
<td><code>Supplier</code>·<code>Consumer</code>·<code>Function</code>·<code>Predicate</code> 대응</td>
</tr>
<tr>
<td>07</td>
<td>어노테이션과 상속</td>
<td>기존 9/17</td>
<td>기존 15분</td>
<td><code>@FunctionalInterface</code> 성립 조건</td>
</tr>
<tr>
<td>08</td>
<td>타입 추론과 대상 타이핑</td>
<td>기존 9/18</td>
<td>기존 90분</td>
<td>컴파일러 추론 한계와 명시적 타입 지정</td>
</tr>
<tr>
<td>09</td>
<td>메서드 참조</td>
<td>11/19 보완</td>
<td>약 60분 구성</td>
<td>람다 vs 메서드 참조 선택 기준</td>
</tr>
<tr>
<td>10</td>
<td>변수 범위와 effectively final</td>
<td>11/19 보완</td>
<td>약 60분 구성</td>
<td>지역 변수 캡처와 객체 내부 상태 변경 구분</td>
</tr>
<tr>
<td>11</td>
<td>예외 처리와 콜백</td>
<td>11/19 보완</td>
<td>약 60분 구성</td>
<td><code>checked exception</code> 전달과 복구 경계</td>
</tr>
<tr>
<td>12</td>
<td>람다와 캡처</td>
<td>11/19 보완</td>
<td>약 60분 구성</td>
<td>선언 시점 vs 지연 실행과 참조 수명</td>
</tr>
<tr>
<td>13</td>
<td>바이트코드 관찰법</td>
<td>11/19 보완</td>
<td>약 60분 구성</td>
<td><code>javap</code> 명령어와 컴파일 결과 확인 항목</td>
</tr>
<tr>
<td>14</td>
<td>통합 필터·정렬 및 회고</td>
<td>11/19 보완</td>
<td>약 60분 구성</td>
<td>일반 반복문 vs 람다 파이프라인 트레이드오프</td>
</tr>
</tbody></table></div>
</section>
<section class="content-section editorial-body" id="basics">
<h2>3. 1–8단원 핵심 정리</h2>
<h3>01. 모던 자바로의 길</h3>
<p>데이터 필터링이나 이벤트 처리에서 <strong>동작 자체를 인자로 넘기면 반복 구조와 조건 로직을 분리</strong>할 수 있습니다. 예를 들어 아이템 목록을 매번 다른 <code>for</code> 루프로 검사하는 대신, 판정 조건을 <code>Predicate</code>로 전달해 재사용성을 높입니다.</p>
<h3>02. 모던 자바의 기능들</h3>
<p>람다는 <strong>동작의 표현</strong>, 함수형 인터페이스는 <strong>동작의 대상 타입</strong>, 스트림은 <strong>데이터 처리 파이프라인</strong>입니다. 셋의 역할을 나누어 이해해야 API 시그니처에서 어떤 입력 타입과 반환 동작을 요구하는지 정확히 읽을 수 있습니다.</p>
<h3>03. 함수형 프로그래밍의 배경</h3>
<p>람다 대수에서 실무로 가져올 핵심은 <strong>입출력을 명확히 하고 작은 동작을 조합하는 설계 관점</strong>입니다. 람다 문법으로 코드를 짧게 줄이더라도 외부 상태를 직접 변경하면 순수 함수가 되지 않습니다.</p>
<h3>04. 익명 클래스와 람다</h3>
<p>익명 클래스는 **자기 자신의 <code>this</code>**를 갖지만, 람다의 <code>this</code>는 <strong>둘러싼 외부 클래스의 인스턴스</strong>를 가리킵니다. 따라서 익명 클래스를 람다로 단순히 치환하면 내부 참조 대상이 달라질 수 있으므로 스코프를 먼저 확인해야 합니다.</p>
<h3>05. 람다 기본 문법</h3>
<p><code>(left, right) -&gt; left + right</code> 형태에서 인자 목록, 화살표, 본문을 구분합니다. 한 줄 표현식은 값을 바로 반환하지만 블록 본문은 <code>return</code>이 필요합니다. 분기·로깅·예외 처리가 길어지면 이름 있는 메서드로 분리해 가독성을 지킵니다.</p>
<h3>06. 함수형 인터페이스</h3>
<p>표준 인터페이스는 역할에 따라 네 가지로 나뉩니다. <code>Supplier</code>(제공), <code>Consumer</code>(소비), <code>Function</code>(변환), <code>Predicate</code>(조건 판정)와 인자·반환값이 없는 <code>Runnable</code>입니다. C#의 <code>Func</code>·<code>Action</code>과 역할은 비슷하지만 제네릭 타입 소거와 캡처 방식은 다릅니다.</p>
<h3>07. 어노테이션과 상속</h3>
<p><code>@FunctionalInterface</code>는 해당 인터페이스가 추상 메서드를 <strong>오직 하나만</strong> 가지는지 컴파일 시점에 검증합니다. <code>default</code> 메서드나 <code>static</code> 메서드, <code>Object</code> 클래스의 메서드를 재선언한 항목은 추상 메서드 개수 제한에 포함되지 않습니다.</p>
<h3>08. 타입 추론과 대상 타이핑</h3>
<p>람다의 타입은 대입받는 변수나 메서드 매개변수의 **대상 타입(Target Type)**으로 결정됩니다. <code>var f = x -&gt; x + 1;</code>처럼 대상 인터페이스가 없으면 컴파일되지 않으며, 연쇄 호출에서 추론이 모호할 때는 명시적 타입 인자나 지역 변수로 타입을 고정해야 합니다.</p>
<p>위 문법 기준은 <a href="https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.27">Java 언어 명세의 람다·메서드 참조 규정</a>을 따릅니다.</p>
</section>
<section class="content-section editorial-body" id="notes">
<h2>4. 9–14단원 심화 노트</h2>
<h3>09. 메서드 참조 — 기존 동작에 이름 붙이기</h3>
<p><strong>핵심 개념</strong>: 람다가 다른 메서드 하나만 그대로 호출한다면 메서드 참조(<code>::</code>)로 의도를 더 선명하게 드러낼 수 있습니다. 정적 메서드, 특정 객체의 인스턴스 메서드, 타입의 인스턴스 메서드, 생성자 참조 네 가지를 구분합니다. <a href="https://docs.oracle.com/javase/tutorial/java/javaOO/methodreferences.html">공식 메서드 참조 설명</a>.</p>
<pre><code class="language-java">Function&lt;String, Integer&gt; lengthA = text -&gt; text.length();
Function&lt;String, Integer&gt; lengthB = String::length;
System.out.println(lengthB.apply(&quot;Mira&quot;));
</code></pre>
<p><strong>예상 결과</strong>: <code>4</code>. 메서드 참조 자체에 독자 타입이 있는 것은 아니며, 대상 <code>Function</code>의 입력·출력 규약과 일치할 때만 성립합니다.</p>
<p><strong>선택 기준</strong>: 추가 변환 없이 기존 메서드를 그대로 위임하면 메서드 참조를 씁니다. 반대로 인자 순서를 바꾸거나 조건이 붙는다면 람다를 유지하는 편이 읽기 쉽습니다.</p>
<p><strong>학습 배분(약 60분)</strong>: 참조 네 형태 비교 15분 · 기존 람다 변환 30분 · 가독성 판단 근거 정리 15분.</p>
<h3>10. 변수 범위 — 지역 변수와 객체 상태 구분</h3>
<p><strong>핵심 개념</strong>: 람다가 외부 지역 변수를 캡처하려면 그 변수는 <code>final</code>이거나 사실상 <code>final</code>(effectively final)이어야 합니다. 참조 변수를 다시 대입하는 행위는 금지되지만, 참조가 가리키는 객체의 내부 필드를 수정하는 것은 문법상 허용됩니다(단, 멀티스레드 동시성 안전을 보장하지는 않습니다).</p>
<pre><code class="language-java">int bonus = 3;
Supplier&lt;Integer&gt; score = () -&gt; 10 + bonus;
System.out.println(score.get());
// bonus = 4; 를 추가하면 effectively final 조건이 깨져 컴파일 에러 발생
</code></pre>
<p><strong>예상 결과</strong>: 재대입이 없으면 <code>13</code>을 출력하며, <code>bonus = 4;</code>를 추가하면 컴파일 단계에서 거부됩니다. (Java SE 규칙 기준 예상 결과)</p>
<p><strong>선택 기준</strong>: 콜백이 외부 가변 상태를 오래 참조하면 버그 원인이 됩니다. 필요한 값만 불변 인자로 복사해 넘기거나, 상태 관리를 전담하는 클래스로 책임을 분리하는 편이 안전합니다.</p>
<p><strong>학습 배분(약 60분)</strong>: 캡처 제약 확인 15분 · 재대입 vs 상태 변경 비교 30분 · 부수 효과 점검 15분.</p>
<h3>11. 예외 처리 — 호출자가 복구 정책을 선택하게 하기</h3>
<p><strong>핵심 개념</strong>: <code>java.util.function</code>의 표준 인터페이스는 <code>checked exception</code>을 던지도록 선언되어 있지 않습니다. <code>IOException</code> 같은 검사 예외를 다루려면 예외를 선언한 전용 인터페이스를 정의하거나, 내부에서 안전하게 래핑·변환하는 정책을 세워야 합니다.</p>
<pre><code class="language-java">@FunctionalInterface
interface CheckedSupplier&lt;T&gt; {
    T get() throws IOException;
}

static String readOrFallback(CheckedSupplier&lt;String&gt; source) {
    try { return source.get(); }
    catch (IOException failure) { return &quot;fallback:&quot; + failure.getMessage(); }
}
</code></pre>
<p><strong>예상 결과</strong>: <code>IOException(&quot;offline&quot;)</code>이 발생하면 <code>&quot;fallback:offline&quot;</code>을 반환합니다. (실무에서는 장애 로깅이나 재시도 정책과 함께 설계)</p>
<p><strong>선택 기준</strong>: 호출자가 실패 복구 방식을 직접 정해야 할 때는 <code>throws</code>를 드러낸 전용 인터페이스가 명확합니다. 스트림 파이프라인 내부에 긴 <code>try/catch</code>를 숨기면 정상 흐름과 예외 경로가 섞여 가독성이 떨어집니다.</p>
<p><strong>학습 배분(약 60분)</strong>: 표준 인터페이스 한계 확인 15분 · 예외 전달 vs 내부 복구 비교 30분 · API 설계 기준 정리 15분.</p>
<h3>12. 람다와 캡처 — 선언과 실행 시점 분리</h3>
<p><strong>핵심 개념</strong>: 람다를 생성·저장한 시점과 실제로 함수형 인터페이스 메서드를 호출해 실행하는 시점은 다릅니다. 특히 UI 버튼이나 게임 이벤트 콜백에 람다를 등록할 때는 캡처된 객체가 언제까지 메모리에 남는지(수명 주기)를 점검해야 합니다.</p>
<pre><code class="language-java">static IntSupplier withBonus(int base) {
    return () -&gt; base + 5;
}
IntSupplier reward = withBonus(10);
System.out.println(reward.getAsInt());
</code></pre>
<p><strong>예상 결과</strong>: <code>15</code>. 메서드가 반환된 뒤에도 캡처된 <code>base</code> 값을 유지해 지연 실행 시 결과를 돌려줍니다. (실제 메모리 할당·캐싱 방식은 JVM 최적화에 따라 달라집니다.)</p>
<p><strong>선택 기준</strong>: 큰 객체나 UI 컨트롤러를 캡처한 람다는 해제 시점을 놓치면 메모리 누수로 이어집니다. 이벤트 구독 해지 책임을 명시하고, 필요한 값만 최소한으로 캡처합니다.</p>
<p><strong>학습 배분(약 60분)</strong>: 선언/실행 시점 도식화 15분 · 캡처 범위 점검 30분 · 참조 수명 정리 15분.</p>
<h3>13. 바이트코드 — 컴파일 결과 확인 방법</h3>
<p><strong>관찰 방법</strong>: <a href="./assets/resources/lambda/LambdaReview.java">LambdaReview.java</a>를 JDK 환경에서 컴파일한 뒤 <code>javap</code> 역어셈블러로 실제 생성 구조를 확인합니다.</p>
<pre><code class="language-text">javac -encoding UTF-8 LambdaReview.java
java LambdaReview
javap -c -p LambdaReview
</code></pre>
<p><strong>핵심 확인 항목</strong>: <code>-c</code> 옵션으로 바이트코드 명령을, <code>-p</code> 옵션으로 <code>private</code> 합성 메서드 생성 여부를 확인합니다. <code>javac</code>는 보통 <code>invokedynamic</code>을 통해 람다를 변환하지만, 실제 최적화와 객체 할당 횟수는 실행 시점 JVM과 측정 도구로 검증해야 합니다. <a href="https://docs.oracle.com/en/java/javase/21/docs/specs/man/javap.html">공식 javap 문서</a>.</p>
<p><strong>학습 배분(약 60분)</strong>: <code>javap</code> 옵션 학습 15분 · 일반 메서드 vs 람다 바이트코드 구조 비교 30분 · 추정과 실측 구분 15분.</p>
<h3>14. 통합 — 조건 필터링·정렬과 표현 선택</h3>
<p><strong>예제 문제</strong>: 가상의 플레이어 목록(<code>Mira Lv.12</code>, <code>Joon Lv.7</code>, <code>Ara Lv.20</code>) 중 <strong>Lv.10 이상</strong>만 골라 <strong>레벨 내림차순 → 이름 오름차순</strong>으로 정렬합니다.</p>
<pre><code class="language-java">players.stream()
    .filter(player -&gt; player.level &gt;= 10)
    .sorted(Comparator.comparingInt((Player player) -&gt; player.level)
        .reversed().thenComparing(player -&gt; player.name))
    .collect(Collectors.toList());
</code></pre>
<p><strong>예상 결과</strong>: 일반 <code>for</code>문 구현과 스트림·람다 구현 모두 <code>[Ara:20, Mira:12]</code>를 반환합니다. 두 결과가 어긋나면 통합 파일에서 <code>AssertionError</code>로 즉시 검증합니다.</p>
<p><strong>선택 기준</strong>: 단순 조건 선별과 정렬 파이프라인은 스트림·람다가 한눈에 들어옵니다. 반면 분기별 로깅, 루프 조기 종료, 세밀한 예외 복구가 얽히면 이름 있는 메서드와 일반 반복문이 디버깅에 유리합니다.</p>
<p><strong>학습 배분(약 60분)</strong>: 정렬 규칙 정의 15분 · 두 구현 코드 비교 30분 · 상황별 선택 기준 정리 15분.</p>
</section>
<section class="content-section editorial-body" id="example">
<h2>5. 통합 예제와 예상 출력</h2>
<p>JDK 미설치 환경에서 문법 규칙 기준으로 작성한 예상 출력입니다. 전체 실행 코드는 <a href="./assets/resources/lambda/LambdaReview.java">LambdaReview.java</a>에서 확인할 수 있습니다.</p>
<pre><code class="language-text">method-reference=4
capture=13
exception=fallback:offline
closure=15
normal=[Ara:20, Mira:12]
lambda=[Ara:20, Mira:12]
</code></pre>
</section>
<section class="content-section editorial-body" id="takeaways">
<h2>6. 최종 회고</h2>
<p><strong>람다 학습의 결론은 &quot;코드를 짧게 쓰는 기술보다, 동작의 타입·수명·예외 경계를 설명하는 능력&quot;입니다.</strong> 대상 타입과 캡처 범위를 이해하고, 예외 복구 책임을 분리한 뒤에야 상황에 맞는 표현(람다 vs 메서드 참조 vs 일반 루프)을 고를 수 있습니다.</p>
<p>Unity C#의 <code>Action</code>/<code>Func</code> 콜백 설계에서도 같은 사고방식이 적용됩니다. 다만 언어별 캡처 방식과 가비지 컬렉션 수명 규칙이 다르므로, 성능 개선 여부는 반드시 프로파일러 실측으로 확인해야 합니다.</p>
<p>14개 단원의 개념 노트와 통합 예제 작성을 완료하고 과제를 마감합니다.</p>
</section>
<section class="content-section editorial-body" id="sources">
<h2>7. 참고 자료 및 원문</h2>
<ul>
<li><a href="https://github.com/Junsu-git/JUNSUJO/blob/main/400_Archive/2026-11-19_%EA%B3%BC%EC%A0%9C%EC%A0%95%EB%A6%AC_%EC%9D%B4%EC%A0%84%EB%B3%B8/JAVA_LAMBDA_14_DAY_PLAN.md" target="_blank" rel="noopener noreferrer">기존 1–8일차 메모와 학습 계획 보관본</a></li>
<li><a href="https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.27">Java Language Specification — Lambda Expressions</a></li>
<li><a href="https://docs.oracle.com/javase/tutorial/java/javaOO/methodreferences.html">Oracle Java Tutorials — Method References</a></li>
<li><a href="https://docs.oracle.com/en/java/javase/21/docs/specs/man/javap.html">Oracle Java 21 Tools Reference — javap</a></li>
</ul>
</section>`,l={slug:t,title:n,description:e,eyebrow:o,heading:d,subtitle:c,toc:a,pageCss:r,bodyHtml:s};export{s as bodyHtml,l as default,e as description,o as eyebrow,d as heading,r as pageCss,t as slug,c as subtitle,n as title,a as toc};
