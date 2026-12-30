# Concept & Formula Sheet

**Strike Goal · TG SI Mains · Arithmetic · 15 chapters**

Use the question's wording to choose a method. Identify the base, time interval and units before substituting numbers. After solving, check the result against the original conditions.

Here × means multiplication, / means division, ^ denotes a power and √ denotes the non-negative square root. In percentage formulas, enter 12 for 12% unless the rate is explicitly a decimal.

## 01. Number System, Divisibility, HCF and LCM

### Number properties and counting

- Natural numbers start at 1 here. Whole numbers include 0. Integers also include negatives. Rational numbers are p/q for integers p and q with q ≠ 0. Terminating and eventually recurring decimals are rational.
- Zero is even, neither positive nor negative. Neither 0 nor 1 is prime or composite. Only 2 is an even prime. Test a possible prime n greater than 1 using primes up to √n.
- Twin primes differ by 2. A perfect number equals the sum of its positive proper divisors. Coprime numbers have HCF 1 and can both be composite.
- For consecutive integers, count = last eligible − first eligible + 1. If the interval is empty, count 0. For equal steps d greater than 0, count = (last eligible − first eligible)/d + 1.
- Multiples of positive m from integer L to U inclusive number floor(U/m) − floor((L−1)/m). For multiples of a or b, add both counts and subtract the LCM count once.
- A two-digit number is 10a + b. Its reversal is 10b + a. Difference = 9(a−b). A leading digit cannot be zero.

### Divisibility, residues and cycles

- Test 2, 5 or 10 by the last digit. For 4 or 25 use the last two digits. For 8 or 125 use the last three. For 3 or 9 use the digit sum. For 11 use the alternating digit sum, including zero and negative multiples of 11.
- For 7, remove the last digit and subtract twice that digit from what remains. Repeat to test divisibility. The transformed value does not generally preserve the original remainder.
- To test a composite divisor, cover every prime power. Passing both 4 and 6 guarantees divisibility by 12, not necessarily 24.
- N = dq + r, where d is positive and 0 ≤ r < d. Least subtraction = r. Least non-negative addition = 0 if r = 0, otherwise d−r. For a strictly positive addition when r = 0, add d.
- Replacing terms by their remainders preserves sums, differences and products after reduction. For powers, list the cycle from exponent 1 and check when repetition starts.
- Last-digit cycles in base 10 are 2 → 4 → 8 → 6, 3 → 9 → 7 → 1, 7 → 9 → 3 → 1 and 8 → 4 → 2 → 6. For 4 and 9 the periods are two. For 0, 1, 5 and 6 the last digit stays fixed for positive powers. A zero exponent remainder selects the last item of a cycle starting at power 1.
- Squares end only in 0, 1, 4, 5, 6 or 9. This rules out impossible endings but cannot confirm a square. Between n² and (n+1)² lie 2n integers for n ≥ 0.

### Factors, HCF and LCM

- For positive N with prime exponents a, b, c, the divisor count is (a+1)(b+1)(c+1). Omit the factor for prime 2 to count odd divisors. Even divisors = total − odd.
- Sum of divisors = product of (1 + p + … + p^a) over all prime powers p^a. Subtract N for the proper-divisor sum. Pair divisors around √N and count a square root once.
- A square requires even exponents. A cube requires multiples of 3. For the least multiplier fill each exponent up to the next valid value. For the least divisor remove the excess.
- HCF uses the minimum exponent across all inputs, including zero. LCM uses the maximum. Repeated division uses HCF(a,b) = HCF(b, remainder of a divided by b).
- For two positive integers only, HCF × LCM = product. If their sum is S and product P, the absolute difference is √(S²−4P).
- With HCF H and LCM L, write the pair as Hx, Hy with coprime x,y and xy = L/H. Assign each complete prime power of L/H to one side. Check order, bounds and exclusions.
- If a ratio a:b is reduced, the numbers are Ha and Hb. Their LCM is Hab. For more than two terms, reduce by the common HCF and use the LCM of the reduced terms.
- For positive fractions in lowest terms, HCF = HCF of numerators / LCM of denominators. LCM = LCM of numerators / HCF of denominators. Scale decimals to integers using the same power of 10 and divide the result by that scale.
- Largest equal group or tile usually calls for HCF. First simultaneous recurrence after a shared start calls for LCM. Different start times require checking offsets.
- Same unknown remainder on division by d means d divides all pairwise differences. For a known remainder subtract it first. Always check d exceeds every remainder.
- Common remainder r for several divisors gives N = k × LCM + r. Common deficit c gives N = k × LCM − c. Impose the requested interval or extra divisibility condition before choosing k.
- In successive division, work backwards. If N divided by a gives quotient q and remainder r, then q divided by b gives t and s, so N = a(bt+s)+r.

### Factorials and progressions

- The exponent of prime p in n! is floor(n/p) + floor(n/p²) + … until zero. For the greatest k such that 12^k divides n!, take the smaller of floor(exponent of 2 / 2) and exponent of 3.
- Trailing decimal zeros = smaller of the counts of 2 and 5. For n! alone, count 5s. For a factorial sum or difference, factor first.
- Arithmetic progression (AP) with first term a and common difference d has term n = a + (n−1)d. Sum = n(first + last)/2. Mean = (first + last)/2. If partial sums are given, term n = S(n) − S(n−1), with S(0) = 0.
- First n natural numbers sum to n(n+1)/2. Their squares sum to n(n+1)(2n+1)/6. Their cubes sum to [n(n+1)/2]². First n positive odd numbers sum to n². Subtract prefix sums for a shifted range.

> **Worked check.** For 100! − 99!, factor out 99! to get 99! × 99. There are 19 + 3 = 22 factors of 5 and enough factors of 2. The answer is 22 zeros. Counting 5s in 100! would give 24.

## 02. Simplification, Fractions, Decimals, Roots and Elementary Algebra

- Handle grouping and powers first. Multiplication and division have equal precedence and proceed left to right. Addition and subtraction likewise. A fraction bar groups its entire numerator and denominator.
- For positive denominators compare a/b and c/d by comparing ad and bc. In products cancel common factors. In sums first factor or use a common denominator.
- A reduced fraction terminates in base 10 exactly when its denominator has only factors 2 and 5, including denominator 1. For denominator 2^a × 5^b, the minimum decimal places needed are max(a,b).
- For a recurring decimal, subtract the integer formed before the repeating block from the integer through one full repeating block. Divide by one 9 per repeating digit followed by one 0 per non-repeating decimal digit. Thus 0.1(27 repeating) = (127−1)/990 = 7/55.
- For positive a, a^m × a^n = a^(m+n), a^m / a^n = a^(m−n), (a^m)^n = a^(mn), a^(−n) = 1/a^n and a^(1/n) is the nth root.
- √(x²) = absolute value of x. For non-negative a,b, √a × √b = √(ab). Roots cannot generally be distributed over addition.
- (a±b)² = a² ± 2ab + b². Also a²−b² = (a−b)(a+b) and (a+b)² − (a−b)² = 4ab.
- a³+b³ = (a+b)(a²−ab+b²). Likewise a³−b³ = (a−b)(a²+ab+b²). If a+b+c = 0 then a³+b³+c³ = 3abc.
- If x + 1/x = t then x² + 1/x² = t²−2. If x − 1/x = t then x² + 1/x² = t²+2. Require x ≠ 0.
- For non-negative u,v with u ≥ v, √(u+v±2√(uv)) = √u ± √v. Check the sign before taking roots.
- Use conjugates to remove a root from the denominator. For example, 1/(√(k+1)+√k) = √(k+1)−√k for k ≥ 0. In a consecutive sum, interior terms cancel.
- For ax+b = c with a ≠ 0, x = (c−b)/a. Reverse an inequality when multiplying or dividing by a negative. Verify answers in the original equation after squaring.

> **Worked check.** √(7+4√3) = 2+√3 because 4+3 = 7 and twice the square root of 4 × 3 is 4√3.

## 03. Ratio, Proportion and Variation

- Convert quantities to the same units and reduce. For a:b = m:n write a = mk, b = nk. From total T use k = T/(m+n). From a known positive difference use k = difference / absolute difference of the ratio terms.
- For a:b = c:d, ad = bc. A fourth proportional to a,b,c is bc/a. The positive mean proportional between a and b is √(ab).
- If A:B = a:b and B:C = c:d then A:B:C = ac:bc:bd. Matching the B terms using their LCM often keeps numbers smaller.
- Divide T in fractional ratios by clearing denominators first. If shares are inversely proportional to a,b,c, use 1/a : 1/b : 1/c.
- Direct variation means y/x is constant. Inverse variation means xy is constant. For y proportional to ab/c, multiply the old y by the two direct change factors and divide by the change factor in c.
- With income ratio a:b and expenditure ratio c:d, write savings as ax−cy and bx−dy. The income and expenditure scales need not match.
- A fixed addition changes a ratio. For initial amounts ak,bk and common addition h, set (ak+h)/(bk+h) equal to the new ratio. A common percentage change leaves the original ratio unchanged.

> **Worked check.** A:B = 3:4 and B:C = 6:5. Make B equal to 12, giving 9:12:10. A total of ₹620 means ₹20 per part and C receives ₹200.

## 04. Percentages and Successive Changes

- Percentage = 100 × part/base. Change % = 100 × (new−old)/old for a positive original base. Moving from 40% to 50% is 10 percentage points but a 25% relative rise.
- A signed change of x% multiplies the base by (1+x/100). To reverse it, divide the final value by that factor if nonzero.
- Successive signed changes x%, y% give x+y+xy/100 percent. Equal rise and fall of x% give a loss of x²/100 percent.
- If A exceeds B by x%, B is 100x/(100+x)% below A. If A is x% below B, B is 100x/(100−x)% above A, for x < 100.
- At fixed expenditure, a price rise of x% requires a quantity reduction of 100x/(100+x)%. For a price fall of x%, quantity can rise by 100x/(100−x)%.
- Population after n identical periods = initial × (1+r/100)^n. Use signed rates and multiply separate factors for successive unequal rates.
- If two students differ by d marks and p percentage points on the same total, total marks = 100d/p. For a two-candidate contest, use the winning margin and the difference in valid-vote percentages.
- Percentage error = 100 × absolute difference / correct value for a positive correct value. Multiplying by k instead of dividing by k multiplies the correct answer by k².
- Useful equivalents include 1/2 = 50%, 1/3 = 33⅓%, 1/4 = 25%, 1/5 = 20%, 1/6 = 16⅔%, 1/8 = 12.5%, 1/9 = 11⅑%, 1/12 = 8⅓%, 1/16 = 6.25% and 1/20 = 5%.

> **Worked check.** After a 20% fall, a value of 100 becomes 80. Restoring the lost 20 requires 20/80 = 25%.

## 05. Averages and Ages

- Total = count × average. To combine groups, divide the sum of their totals by the combined count. In a frequency table, multiply each value by its frequency first.
- For easy mental work choose a convenient assumed mean A. Actual mean = A + (sum of signed deviations from A)/count.
- Replacing one member in a group of n gives incoming value − outgoing value = n × change in average. For multiple replacements, use the difference in their totals.
- A newcomer has value (n+1) × new mean − n × old mean. A departing member has value n × old mean − (n−1) × new mean.
- For overlapping groups, common total = first total + second total − union total. Divide by the number of common members if their mean is required.
- For a corrected entry, true mean = recorded mean + (correct value−wrong value)/n. For a batsman, confirm whether the denominator counts innings or dismissals.
- Age differences stay fixed. After t years, each current member gains t years, so an unchanged group of n gains nt years in total. For a past ratio, subtract t from each age before comparing.

> **Worked check.** The average of 24 people rises by 1.5 years when a 30-year-old leaves and a newcomer joins. The newcomer is 30 + 24 × 1.5 = 66 years old.

## 06. Profit, Loss, Discount and False Weights

- CP is cost price including relevant expenses, SP is selling price and MP is marked price. Profit = SP−CP. Ordinary profit or loss percentage uses CP as the base. Discount uses MP.
- SP = CP × (1+p/100) for profit p%. Use a negative p for loss. SP = MP × (1−d/100) for discount d%. Reverse by division.
- A markup of m% followed by a discount of d% gives net gain % = m−d−md/100. Equivalent discount for d₁ and d₂ is d₁+d₂−d₁d₂/100.
- If profit is p% of SP, it equals 100p/(100−p)% of CP. If profit is p% of CP, it equals 100p/(100+p)% of SP.
- Two articles sold at the same SP with equal gain and loss rates x% give an overall loss of x²/100 percent. With equal CP, those rates cancel. For unequal bases, add actual costs and proceeds.
- A trader charging the true cost of W grams while delivering w grams gains 100(W−w)/w percent. If the quoted price changes too, multiply the quoted price factor by W/w before deducting 1.
- Buying a articles for ₹b and selling c for ₹d gives SP/CP per item = ad/(bc). For successive traders, multiply their individual price factors.

> **Worked check.** Marking ₹100 up by 40% and allowing 25% off gives ₹140 × 0.75 = ₹105. The gain is 5%.

## 07. Simple Interest, Compound Interest and Instalments

### Choose one time unit

- Let P be principal, A final amount, R annual rate in percent and t time in years. Simple interest (SI) = P × R × t / 100. A = P(1+Rt/100). Present principal = A/(1+Rt/100).
- If a sum becomes k times itself at SI in t years, R = 100(k−1)/t. At the same rate, times to reach different multiples are proportional to the multiples minus 1.
- For compound interest (CI), use decimal rate i **per period** and n complete periods. A = P(1+i)^n and CI = A−P. Present value = A/(1+i)^n.
- For nominal annual R% compounded m times a year, i = R/(100m), n = mt. Effective annual percentage = 100[(1+i)^m − 1]. With annual compounding and a broken period, follow the stated rule for the fraction of a year.
- For identical annual rates i expressed as a decimal, CI−SI over two years = Pi². Over three years it is Pi²(3+i). Both comparisons assume the same original principal and no interim payments.
- Successive year amounts under constant annual compounding give i = later amount / earlier amount − 1. The ratio of consecutive years' interest amounts also equals 1+i when interest is nonzero.
- With changing rates multiply the factors for each period. For depreciation use 1−i. For multiple simple-interest investments add each principal × rate × time separately.

### Repayment

- At compound interest, after one period and an end payment X, new balance = old balance × (1+i) − X. A payment made at the beginning reduces the balance before interest accrues.
- For n equal end-of-period payments clearing P, X = Pi/[1−(1+i)^(−n)] for i > 0. At zero interest X = P/n. A down payment first reduces P.
- At simple interest, when each payment earns SI up to a common due date, add its maturity value. For n equal annual payments X at year ends and annual decimal rate i, equivalent value at year n = X[n + i × n(n−1)/2]. Use a reducing-balance calculation if the contract instead charges only on the outstanding balance.

> **Worked check.** ₹2,100 borrowed at 10% per year compounded annually is cleared by two equal year-end payments of ₹1,210. After the first payment ₹2,310 − ₹1,210 = ₹1,100 remains. It grows to ₹1,210.

## 08. Partnership and Investments

- Profit shares follow capital × time when the agreement uses investment exposure. With fixed duration compare capital alone. With equal capital compare duration alone.
- For changes in capital, calculate the sum of balance × duration over each interval. Joining after m complete months of a 12-month business gives 12−m months of investment.
- For two partners with constant investments, profit A / profit B = (capital A × time A)/(capital B × time B). Reverse the equation for a missing investment or joining date.
- Deduct agreed salaries, interest on capital and commissions in the order specified. Divide only the residual pool in the investment ratio, then add individual entitlements.
- Commission at c% of profit P before commission = Pc/100. Commission at c% of the balance after charging that commission = Pc/(100+c). Read which base applies.
- When profit ratios change between years, distribute each year's profit using that year's ratio, then add each person's shares.

> **Worked check.** A invests ₹40,000 for 12 months. B invests ₹60,000 for 6 months, then ₹20,000 for 6. Both exposures are ₹4,80,000-months, so each gets half of the distributable profit.

## 09. Mixtures, Alligation and Replacement

- Track the quantity of the ingredient that matters. Ingredient amount = total quantity × concentration as a decimal. Final concentration = total ingredient / total mixture.
- For two sources of strengths L and H producing target M, low quantity : high quantity = (H−M):(M−L), assuming L < M < H. The larger distance from the target belongs to the opposite ingredient.
- For dilution with pure water, solute is unchanged. Initial volume × initial strength = final volume × final strength. For evaporation of water alone use the same conservation equation.
- From a well-mixed vessel of volume V, remove x and refill with water each time. Original solute after n rounds = initial solute × (1−x/V)^n. Different withdrawal volumes require separate factors.
- If the refill has fixed concentration c, the gap from c shrinks by the same factor. Final strength = c + (initial strength−c)(1−x/V)^n.
- Equal samples from unequal vessels use equal weights. Combining whole vessels uses actual volumes. Convert each internal ratio to a fraction before averaging.
- For a price mixture sold at profit p% on cost, first find the target cost by dividing selling price by (1+p/100). Apply alligation to costs in the same units.

> **Worked check.** A 40 L vessel of milk loses 10 L of well-mixed liquid and is topped up with water twice. Milk left = 40 × (3/4)² = 22.5 L. The second withdrawal includes water.

## 10. Time and Work, Pipes and Cisterns

- Treat total work as 1 or choose the LCM of individual completion times as total work units. Rate = work/time. A person finishing in a days completes 1/a each day.
- Two workers taking a,b days individually finish together in ab/(a+b) days at constant independent rates. If together they take t and A alone takes a, B alone takes at/(a−t) for a > t.
- For equal work, efficiency ratio is the inverse time ratio. If A is 25% more efficient, A takes 1/1.25 = 80% of B's time.
- Work is proportional to workers × days × hours per day × efficiency per worker for uniform teams. For different worker types add the rates of each group.
- For joining or leaving, list intervals with unchanged teams. Work completed = sum of rate × time over intervals. Divide remaining work by the final team's rate.
- If daily rates of AB, BC and CA are x,y,z, all three together do (x+y+z)/2 per day. A alone does (x+z−y)/2.
- For alternating work, sum one full cycle. Stop before the last incomplete cycle and follow the actual order. The last worker may finish in a fraction of a day.
- For a team growing by one equal worker each day, n days starting with one worker give n(n+1)/2 worker-days.
- Inlet rates are positive and outlet rates negative. If one fills in a hours and another empties in b hours, net rate = 1/a−1/b. Use the unfilled fraction when filling and the current contents when draining.
- For net zero rate the level stays unchanged while both rates remain constant. For a tank doubling its contents every t minutes, it was half full t minutes before filling.

> **Worked check.** Workers who take 12 and 18 days individually can be assigned 36 units of work. They complete 3 and 2 units per day. After 4 days together 16 units remain, so the second worker needs 8 more days alone.

## 11. Work and Wages

- When payment follows output, individual contribution = efficiency × actual time. For a group, include the number of workers. Share = total wage pool × contribution / total contribution.
- Equal time permits the use of efficiency ratios directly. Equal efficiency permits the use of time ratios. Equal daily pay is a separate contractual condition.
- If daily wage rates are specified, pay = rate × days worked. A daily-wage ratio can differ from the productivity ratio. Use productivity to find duration and wage rates to find payment.
- When two known workers and a helper finish a single job in t days, the helper's fraction is 1−t/a−t/b if both known workers worked all t days. A negative result signals inconsistent assumptions.
- For a fixed contract with a bonus or penalty, adjust the pool according to the stated agreement before allocating it.

> **Worked check.** A works at twice B's rate for 3 days. B works for 8 days. Their contributions are 6:8 = 3:4, so a ₹7,000 output-based payment splits into ₹3,000 and ₹4,000.

## 12. Time, Speed, Distance, Trains, Boats and Races

### Journeys and meetings

- Distance = speed × time. Convert km/h to m/s by multiplying by 5/18 and reverse by 18/5. Convert minutes to hours by dividing by 60.
- Average speed = total distance / total elapsed time. Include stops if the question asks for the overall journey. Equal times give (u+v)/2. Equal distances give 2uv/(u+v).
- Over the same distance, speed and time are inversely proportional. A speed rise of p% cuts time by 100p/(100+p)%. A fall of p% increases time by 100p/(100−p)%.
- For speeds v > u and a time difference t over a fixed route, distance = uvt/(v−u). Add the early and late times if they fall on opposite sides of schedule. Subtract if both are late or both early.
- Moving towards each other gives closing speed u+v. Pursuit in one direction uses faster−slower. Include the first traveller's head start.
- Two travellers start together from opposite ends and keep constant speeds. If A and B need a and b hours after meeting to reach the opposite ends, A:B speed = √b:√a and time before meeting = √(ab).
- On a circular track of length L, successive meetings are L/(u+v) apart in opposite directions or L/absolute speed difference in the same direction. The first meeting depends on the initial gap.

### Trains, boats and races

- Crossing a pole or point takes train length / relative speed. Crossing a platform adds platform length. Two trains fully crossing use the sum of lengths divided by the appropriate relative speed.
- Still-water speed u and current v give downstream u+v and upstream u−v. From downstream D and upstream U, u = (D+U)/2 and v = (D−U)/2. Upstream progress requires u > v.
- A raft drifts at the current speed. A floating object and a powered boat share the current, so their relative speed magnitude is the boat's still-water speed on a straight stream.
- In a race of length L, A beating B by d metres means speed A:B = L:(L−d) for a common start. A time margin in seconds measures the loser's time to cover the remaining distance.
- If A beats B by x and B beats C by y in equal-length races L, A beats C by x+y−xy/L. For a head start, use each runner's actual distance and running time.

> **Worked check.** An outward journey at 30 km/h and equal-distance return at 60 km/h average 40 km/h. Take 60 km each way to see 120 km in 3 hours.

## 13. Clocks and Calendars

### Clocks

- The minute hand moves 6° per minute and the hour hand 0.5°. Relative speed is 5.5° per minute. For h hours after 12 and m minutes, take d = absolute value of 30h−5.5m. The smaller angle is min(d,360−d).
- For target smaller angle θ, solve 5.5m−30h = 360k ± θ for integer k. Keep only 0 ≤ m < 60 and remove duplicates. For right angles use 90°, for opposition 180° and for coincidence 0°.
- Successive coincidences are 720/11 minutes apart. In 12 hours counting the start once and excluding the end, there are 11 coincidences, 11 oppositions and 22 right angles. A straight line can mean either coincidence or opposition. Check the wording.
- A clock gaining g minutes per true day runs at (1440+g)/1440 times real speed. For a loss subtract g. Divide displayed elapsed time by the rate factor to recover actual elapsed time.
- A faulty analogue clock with normal gearing whose hands coincide every t true minutes runs at (720/11)/t times normal speed. A 12-hour display agrees again after a net drift of 720 minutes.
- For a standard unnumbered dial reflected vertically, subtract displayed time from 11:60 and interpret hour 0 as 12. Treat 12 as 0 before subtraction.

### Calendars

- Gregorian leap years are divisible by 4, except century years must be divisible by 400. Thus 1900 and 2100 are ordinary, while 2000 is leap.
- Leap years through positive year Y = floor(Y/4)−floor(Y/100)+floor(Y/400). For an inclusive range A to B subtract the count through A−1 from the count through B.
- A normal year shifts the next January 1 by one weekday and a leap year by two. The Gregorian calendar repeats every 400 years. Two years have identical calendars if January 1 matches and both have the same leap status.
- For a weekday shift use elapsed days modulo 7. Exclude the starting date when counting days elapsed. For dates other than January 1, check whether February 29 is actually crossed.
- Thirty-day months are April, June, September and November. February has 28 or 29 days. The rest have 31. In 31 days the first three weekdays occur five times.

> **Worked check.** At 3:20 the hour hand has reached 100° and the minute hand 120°. Their separation is 20°. Freezing the hour hand at 3 gives an incorrect 30°.

## 14. Geometry and Two-Dimensional Mensuration

### Angles, triangles and similarity

- A straight angle is 180° and a full turn 360°. Vertically opposite angles are equal. A transversal across parallel lines gives equal alternate and corresponding angles. Interior angles on the same side sum to 180°.
- Triangle angles sum to 180°. An exterior angle equals the sum of the two remote interior angles. A longer side lies opposite a larger angle. For sides a,b,x require absolute difference of a,b < x < a+b.
- Triangle area = base × perpendicular height / 2. For sides a,b,c and semiperimeter s = (a+b+c)/2, Heron's formula gives √[s(s−a)(s−b)(s−c)]. Also area = inradius × s = abc/(4 × circumradius).
- In a right triangle, hypotenuse² = sum of leg squares. Useful triples include 3–4–5, 5–12–13, 7–24–25 and 8–15–17. The midpoint of the hypotenuse is the circumcentre. Inradius = (leg₁+leg₂−hypotenuse)/2.
- Sides opposite angles 30°, 60°, 90° are proportional to 1:√3:2. For 45°, 45°, 90° use 1:1:√2. For an acute angle in a right triangle, sine = opposite/hypotenuse, cosine = adjacent/hypotenuse and tangent = opposite/adjacent.
- Equilateral triangle of side a has height (√3 × a)/2 and area (√3 × a²)/4, where √3 multiplies the side or its square. Circumradius = two-thirds of the height and inradius = one-third.
- Similar triangles with side ratio m:n have perimeter ratio m:n and area ratio m²:n². Equal-height triangles have areas proportional to their bases. A median halves the area. The centroid divides a median 2:1 from the vertex.
- The orthocentre is where altitudes meet, the incentre is where internal angle bisectors meet and the circumcentre is where perpendicular bisectors meet. In a right triangle the orthocentre is the right-angle vertex.

### Plane figures

| Figure | Area | Boundary or extra relation |
|---|---|---|
| Square, side a | a² = diagonal²/2 | Perimeter 4a, diagonal a√2 |
| Rectangle, length l and breadth b | lb | Perimeter 2(l+b), diagonal √(l²+b²) |
| Parallelogram | base × perpendicular height | Perimeter twice the sum of adjacent sides |
| Rhombus | d₁d₂/2 | Diagonals bisect at right angles |
| Trapezium, parallel sides a,b | (a+b)h/2 | h is perpendicular separation |
| Regular hexagon, side a | 3√3 × a²/2 | Circumradius a, perimeter 6a |
| Circle, radius r | πr² | Circumference 2πr |
| Semicircle | πr²/2 | Perimeter πr+2r including the diameter |
| Annulus | π(R²−r²) | Total boundary 2π(R+r) |

- For a convex n-gon, interior sum = (n−2)180°. A regular polygon has exterior angle 360°/n. Area of a regular polygon = perimeter × apothem / 2.
- The central angle is twice an inscribed angle on the same arc. An angle in a semicircle is 90°. Opposite angles in a cyclic quadrilateral sum to 180°. A tangent is perpendicular to the radius at contact.
- A chord at perpendicular distance d from the centre has length 2√(r²−d²). Equal tangents from an external point have equal lengths.
- For θ degrees, arc length = 2πrθ/360 and sector area = πr²θ/360 = r × arc length / 2. For θ radians use rθ and r²θ/2. Minor segment area = minor sector area − central triangle area.
- A uniform outer path of width w around a rectangle has area (l+2w)(b+2w)−lb. For an inner path use lb−(l−2w)(b−2w) when both inner dimensions are non-negative. Two perpendicular full-length roads of width w inside it occupy w(l+b)−w².
- Re-bending a wire preserves length. Cutting and rearranging without loss preserves area. A linear scale factor k changes area by k². A wheel rolling without slipping covers its circumference each turn.
- For the largest square tile fitting an integer-sided rectangle exactly, convert lengths to the same unit and take their HCF. Divide floor area by tile area for the count.

> **Worked check.** Two 2 m wide roads cross at right angles through a 30 m by 20 m field. Area = 60 + 40 − 4 = 96 m². The square at their intersection was counted twice.

## 15. Three-Dimensional Mensuration

Let r be radius, h vertical height and s slant height. For a right circular cone, s = √(r²+h²). For a frustum with radii R and r, s = √[h²+(R−r)²].

| Solid | Volume | Lateral or curved area | Total area when closed |
|---|---|---|---|
| Cube, edge a | a³ | 4a² | 6a² |
| Cuboid, l by b by h | lbh | 2h(l+b) | 2(lb+bh+hl) |
| Right circular cylinder | πr²h | 2πrh | 2πr(h+r) |
| Right circular cone | πr²h/3 | πrs | πr(s+r) |
| Sphere | 4πr³/3 | 4πr² | 4πr² |
| Hemisphere | 2πr³/3 | 2πr² | 3πr² |
| Conical frustum | πh(R²+Rr+r²)/3 | π(R+r)s | π(R+r)s + π(R²+r²) |
| Right prism, base area B and perimeter P | Bh | Ph | Ph+2B |
| Regular pyramid, base area B and perimeter P | Bh/3 | Ps/2 | Ps/2+B |

- Cuboid space diagonal = √(l²+b²+h²). Cube space diagonal = a√3. Face diagonal = a√2.
- **Capacity** uses internal dimensions. **Material** uses outer volume minus cavity volume. A closed box of uniform thickness t loses 2t from each outer dimension. For an open top with a bottom, internal height is H−t.
- Hollow cylinder material = πh(R²−r²). Inner and outer curved areas together = 2πh(R+r). Add annular ends only when exposed.
- For a tent, count canvas surfaces actually present. For joined solids subtract both copies of a shared face from the sum of their separate total surface areas. For a hole, include newly exposed inner surfaces.
- Melting and recasting the same material without waste preserves volume. Number of complete objects = floor(usable volume / volume of one). For similar solids, length ratio k gives surface ratio k² and volume ratio k³.
- A fully submerged object displaces its immersed volume. In a straight-sided tank, rise in level = displaced volume / horizontal base area, provided there is no overflow.
- A roller sweeping one complete turn covers 2πr × roller length if there is no overlap or slip. Flow volume = cross-sectional area × flow speed × time.
- 1 m² = 10,000 cm². 1 hectare = 10,000 m². 1 m³ = 1,000 L = 1,000,000 cm³. 1 L = 1,000 cm³ and 1 mL = 1 cm³. Keep π symbolic unless a value or rounding rule is given.

> **Worked check.** A sphere of radius 6 cm is recast into spheres of radius 2 cm without loss. The count is (6/2)³ = 27. Using the surface-area ratio would incorrectly give 9.
