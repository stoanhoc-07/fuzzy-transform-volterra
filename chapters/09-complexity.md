# Chương 9 · Cầu phương, lập trình và độ phức tạp

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/chapters/09-complexity.md) · [Nguồn](../references.md)

| Buổi | Câu hỏi chính | Tự dựng lại | Vận dụng |
|---|---|---|---|
| [1](#buoi-9-1) | Tăng chậm hơn có nghĩa gì? | Tìm ngưỡng nhỏ nhất cho tỉ số chi phí. | Giải năm bài và tự trả lời câu 1.9. |
| [2](#buoi-9-2) | Độ chính xác cầu phương ảnh hưởng nghiệm thế nào? | Chặn nhiễu qua nghịch đảo. | Đếm lại khi gấp đôi cả $N$ và $q$. |
| [3](#thuc-hanh-chi-phi) | Mã thực hiện đúng phép đếm nào? | Đối chiếu kích thước các mảng với công thức. | Chạy P4 rồi thay mật độ đo sai số. |

<a id="buoi-9-1"></a>

## Công việc nào tốn nhiều nhất?

Ma trận $K$ có $n^2$ phần tử, mỗi phần tử là tích phân hai chiều. Câu hỏi đầu tiên khi đọc Mục 6.2 là một tích phân cần bao nhiêu lần tính hàm. Câu hỏi thứ hai là sai số của nó đi vào nghiệm thế nào.

<a id="def-cost"></a>

**Định nghĩa 9.1 · Kích thước và đơn vị chi phí**

Ký hiệu $n$ là số nút, $N=n-1$ là số ô, $q$ là số điểm Gauss mỗi ô. Ta đếm riêng số giá trị vô hướng $k(t,s)$ phải tính, số phép nhân và chia trong hệ, và số phần tử cần lưu cùng lúc. Thời gian thực còn phụ thuộc máy và thư viện. Một phép gọi trả mảng $p\times q$ chứa $pq$ giá trị vô hướng.

<a id="so-sanh-chi-phi"></a>

## Khi nào một phương pháp cần ít phép toán hơn?

Ở một phép thử nhỏ, phương pháp A cần gấp 100 lần số phép toán của B. Có nên bỏ A? Muốn trả lời, phải biết công việc đang đếm, kích thước sẽ dùng và độ chính xác mà mỗi phương pháp đạt được. Bài này phát triển từ Buổi 01 trong *Bài giảng tích lũy*, ngày 29/12/2026.

### Đầu ra của một phương pháp Volterra

Bài toán của P24 là tìm $u$ trong $u(t)=g(t)+\lambda\int_a^t k(t,s)u(s)\,\mathrm ds$. Sau khi giải hệ, ta có các hệ số $U_i$ và có thể đánh giá $u_h(x)$ giữa hai nút. Với $x=t_i+\theta h$, $0\le\theta\le1$,

$
u_h(x)=(1-\theta)U_i+\theta U_{i+1}.
$

Chẳng hạn ở [ví dụ P4 ba nút](08-convergence.md#p4-he), $U_1=1/6$, $U_2=13/18$. Tại $x=1/4$,

$
u_h(1/4)=\tfrac12(1/6+13/18)=4/9.
$

Nghiệm đúng ở đó là $e^{1/4}-1\approx0{,}2840$. Biết cách tính giá trị giữa hai nút và biết độ chính xác của giá trị ấy là hai yêu cầu riêng. Xem động cơ của phương pháp và công thức (48) [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra), pp. 1-3, 15].

| Câu hỏi | Đại lượng phải ghi |
|---|---|
| Bài toán lớn đến đâu? | $n$ nút, $N=n-1$ đoạn, $q$ điểm Gauss mỗi đoạn, số điểm cần trả kết quả |
| Thực hiện bao nhiêu công việc? | $T(n)$ với đơn vị đếm đã chọn, chẳng hạn số giá trị vô hướng của $k$ |
| Mất bao lâu? | Thời gian đo trên máy, phạm vi đo, số lần lặp và cách tổng hợp |
| Đã đạt mục tiêu chưa? | Cùng bài toán, cùng chuẩn đo sai số và cùng dung sai |

### Đọc dọc và đọc ngang một bảng chi phí

Giả sử hai phương pháp đáp ứng cùng yêu cầu chính xác. Chọn cùng một đơn vị công việc. Trong **ví dụ tự xây dựng** này, giả sử số phép toán lần lượt là

$
T_A(n)=1000n,\qquad T_B(n)=n^2,\qquad n\in\mathbb N,\ n\ge1.
$

| $n$ | $T_A(n)$ | $T_B(n)$ | $T_A(n)/T_B(n)$ |
|---:|---:|---:|---:|
| 10 | 10 000 | 100 | 100 |
| 100 | 100 000 | 10 000 | 10 |
| 1 000 | 1 000 000 | 1 000 000 | 1 |
| 10 000 | 10 000 000 | 100 000 000 | 0,1 |
| 100 000 | 100 000 000 | 10 000 000 000 | 0,01 |

**Đọc dọc.** Giữ phương pháp cố định và đổi kích thước. Ta có

$
\frac{T_A(10n)}{T_A(n)}=10,\qquad
\frac{T_B(10n)}{T_B(n)}=100.
$

Với $n_k=10^k$, hai dãy theo $k$ là cấp số nhân công bội 10 và 100. Theo biến $n$, chi phí vẫn là đa thức bậc một và hai.

**Đọc ngang.** Giữ $n$ cố định và đổi phương pháp. Muốn tính phần chi phí của A so với B, đặt A ở tử. Tỉ số $1000/n$ bằng 1 tại $n=1000$. A cần ít phép toán hơn từ $n=1001$. Nếu hỏi B gấp bao nhiêu lần A, dùng $n/1000$.

### Từ nhỏ hơn đến nhỏ tùy ý theo tỉ lệ

Với $n>1$ có $n<2n$ và $n<n^2$. Tỉ số thứ nhất luôn bằng $1/2$, còn tỉ số thứ hai tiến về 0. Cả hai tử số cùng tăng vô hạn.

<a id="def-cost-orders"></a>

**Định nghĩa 9.2 · So sánh tiệm cận khi kích thước tăng**

Cho $f,g$ xác định trên các số nguyên dương, $f(n)\ge0$ và $g(n)>0$ từ một chỉ số trở đi. Khi $n\to\infty$,

$
\begin{aligned}
f=O(g)&\iff \exists C>0,\ \exists n_0,\ \forall n\ge n_0,\quad f(n)\le Cg(n),\\
f=\Theta(g)&\iff \exists c,C>0,\ \exists n_0,\ \forall n\ge n_0,\\
&\hspace{7em}cg(n)\le f(n)\le Cg(n),\\
f=o(g)&\iff \forall\varepsilon>0,\ \exists n_0(\varepsilon),\ \forall n\ge n_0(\varepsilon),\\
&\hspace{7em} f(n)<\varepsilon g(n).
\end{aligned}
$

$O$ lớn cho cận trên, $\Theta$ cho hai cận cùng bậc, $o$ nhỏ cho sự triệt tiêu của tỉ số. Các hằng $c,C$ độc lập với $n$. Ở đây $\Theta$ là ký hiệu bậc tăng trưởng, còn $\Theta(t)$ trong Chương 6 là một hàm cụ thể.

<a id="prp-cost-ratio"></a>

**Mệnh đề 9.1 · Tiêu chuẩn tỉ số**

Theo [Định nghĩa 9.2](#def-cost-orders), $f=o(g)$ tương đương $\lim_{n\to\infty}f(n)/g(n)=0$. Nếu tỉ số tiến đến $L$ hữu hạn và dương thì $f=\Theta(g)$.

**Chứng minh.**

Chọn $n_1$ để $g(n)>0$ và $f(n)\ge0$ với $n\ge n_1$. Khi đó

$
\left|f(n)/g(n)-0\right|<\varepsilon
\iff f(n)<\varepsilon g(n).
$

Ở mỗi chiều, thay ngưỡng bởi $\max(n_0,n_1)$ cho đúng các lượng từ. Nếu $L>0$, áp dụng định nghĩa giới hạn với $\varepsilon=L/2$,

$
\left|\frac{f(n)}{g(n)}-L\right|<\frac L2
\ \Longrightarrow\
\frac L2 g(n)< f(n)<\frac{3L}{2}g(n).
$

Chọn $c=L/2$, $C=3L/2$. Chiều đảo của kết luận thứ hai cần xét riêng trong bài tự luyện 3.

$\square$

Ví dụ, $100n^2$ và $2n^2$ cùng bậc nhưng chênh nhau đúng 50 lần. Hệ số này quan trọng khi dự toán một cấu hình cụ thể.

### Tự dựng chứng minh bằng ngưỡng

**Tìm ý tưởng.** Làm ngược từ đích. Với $n,\varepsilon>0$,

$
1000/n<\varepsilon\iff 1000<\varepsilon n\iff n>1000/\varepsilon.
$

Ký hiệu $\lfloor x\rfloor$ là số nguyên lớn nhất không vượt $x$, $\lceil x\rceil$ là số nguyên nhỏ nhất không dưới $x$. Khi $x$ là số nguyên thì $\lceil x\rceil=x$ chưa thỏa yêu cầu lớn hơn nghiêm ngặt.

<a id="prp-cost-threshold"></a>

**Mệnh đề 9.2 · Ngưỡng nguyên nhỏ nhất**

Với $T_A(n)=1000n$, $T_B(n)=n^2$ và $\varepsilon>0$, ngưỡng nguyên dương nhỏ nhất bảo đảm $T_A(n)/T_B(n)<\varepsilon$ với mọi $n\ge n_0$ là

$
n_0=\left\lfloor\frac{1000}{\varepsilon}\right\rfloor+1.
$

Do đó $T_A=o(T_B)$.

**Chứng minh.**

Cho $\varepsilon>0$ tùy ý. Đặt $x=1000/\varepsilon$ và $n_0=\lfloor x\rfloor+1$. Với mọi số nguyên $n\ge n_0>x>0$, phép lấy nghịch đảo đảo chiều bất đẳng thức, nên

$
\left|\frac{T_A(n)}{T_B(n)}-0\right|
=\frac{1000}{n}\le\frac{1000}{n_0}<\frac{1000}{x}=\varepsilon.
$

Nếu $n_0>1$ thì $n_0-1=\lfloor x\rfloor\le x$, suy ra $1000/(n_0-1)\ge\varepsilon$. Nếu $n_0=1$ thì không có số nguyên dương nhỏ hơn. Điều này chứng minh cả tính đủ và tính nhỏ nhất. Dùng [Mệnh đề 9.1](#prp-cost-ratio) để kết luận.

$\square$

**Tự kiểm tra.** Với yêu cầu *nhiều nhất* $1\%$, ngưỡng là $100\,000$. Với yêu cầu *nhỏ hơn* $1\%$, ngưỡng là $100\,001$. Tính giảm ở đây do $1000/(n+1)<1000/n$. Hội tụ về 0 tự nó chưa bảo đảm tính giảm hoặc không âm, như dãy $(-1)^n/n$.

**Dự đoán.** Đặt $\varepsilon=1\%$ và dự đoán dấu so sánh tại $n_0-1,n_0$. Sau đó đổi giữa hai yêu cầu. Đồ thị phóng to vài số nguyên sát ngưỡng, trục đứng biểu diễn $1000/n-\varepsilon$ theo đơn vị một phần triệu.

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Vì sao điểm có tung độ 0 được nhận trong đúng một trường hợp? Thử lại với $3\%$ và giải thích vì sao hai ngưỡng trùng nhau.

### Từ bảng tam giác đến cách đếm của P24

<a id="prp-cost-triangle"></a>

**Mệnh đề 9.3 · Giảm số vị trí và bậc tăng trưởng**

Bảng $n\times n$ có $n^2$ vị trí. Nếu chỉ lập các vị trí $j\le i$ và tính cả đường chéo, số vị trí là $n(n+1)/2=\Theta(n^2)$. Nếu mỗi vị trí dùng đúng $q^2$ giá trị của hạt nhân, không dùng lại kết quả, tổng số giá trị là $q^2 n(n+1)/2$.

**Chứng minh.**

Hàng $i$ cần $i$ vị trí. Ghép tổng theo hai thứ tự,

$
2\sum_{i=1}^n i=\sum_{i=1}^n(i+n+1-i)=n(n+1).
$

Chia cho $2n^2$ cho tỉ số $1/2+1/(2n)\to1/2$. Áp dụng [Mệnh đề 9.1](#prp-cost-ratio) rồi nhân số vị trí với chi phí một vị trí.

$\square$

**Đối chiếu với hệ thật.** Ma trận thành phần $K$ có thể đặc trên cả hình vuông. Theo [Mệnh đề 7.5](07-operational-matrix.md#prp-causal), trong $M_h=K\odot P^\top$ các vị trí $j>i$ và $(1,1)$ đều có trọng số 0. Nếu chỉ cần $M_h$, số vị trí có trọng số khác 0 là $n(n+1)/2-1$. Riêng số tích với **ẩn cũ** trong thế tiến là $n(n-1)/2$. Với $n=3$, ba con số lần lượt là 6 vị trí tam giác, 5 trọng số khác 0 và 3 tích với ẩn cũ. Không thể dùng một trong ba con số thay cho cả ba.

| Việc cần kiểm tra | Phát biểu và điều kiện | Vị trí |
|---|---|---|
| Lập dữ liệu S2 | P24 ước lượng $O(n)$ cho $\mathbf G$, $O(n^2)$ cho $K$ với số phép toán cố định mỗi thành phần. | §6.2, tr. 17 |
| Giải hệ S5 | Thế tiến từ hệ (46) cần $O(n^2)$. Biểu thức nghịch đảo ở (47) không buộc ta lập nghịch đảo. | §§5 và 6.2, tr. 15–17 |
| Trả nghiệm S6 | Theo (48), nghiệm gần đúng là tổ hợp hàm cơ sở. Trên lưới đều đã biết bước, xác định đoạn bằng chỉ số và ghép hai hệ số cần $O(1)$ cho mỗi điểm. Đây là phép đếm của giáo trình. | §5, tr. 15 và [Định nghĩa 3.3](03-approximation.md#def-hat) |

Nguồn đối chiếu là [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra), pp. 15-17]. Bài báo dùng $n$ hàm cơ sở. Giáo trình tách riêng $q$ để khảo sát trường hợp thay đổi độ chính xác cầu phương. Khi trả kết quả tại $m$ điểm bằng cách trên, chi phí bổ sung là $O(m)$. Với $q$ cố định và các thao tác vô hướng có chi phí bị chặn, cận chung là $O(n^2+m)$. Muốn khẳng định phương pháp nào tốn ít thời gian hơn ở một độ chính xác cụ thể còn cần [phép đối chứng cùng dung sai](10-research.md#cung-dung-sai).

<a id="tu-luyen-chi-phi"></a>

### Tự luyện sau bài giảng

**Bài 1.** Cho $T(n)=3n^2+5n$. Tính $T(2n)/T(n)$ và giới hạn. Vì sao chỉ biết $T(n)=O(n^2)$ chưa đủ để dự đoán giới hạn ấy?

**Bài 2.** Cho $a,b,\varepsilon>0$. Tự viết lại chứng minh tìm ngưỡng nguyên dương nhỏ nhất sao cho $an/(bn^2)<\varepsilon$ với mọi $n\ge n_0$. Đổi dấu thành $\le$ thì kết quả thay đổi thế nào?

**Bài 3.** Nếu $f,g$ đều thuộc $\Theta(n^2)$ thì $f(n)/g(n)$ có nhất thiết hội tụ? Hãy dựng ví dụ hoặc chứng minh.

**Bài 4.** Với bảng tam giác trong [Mệnh đề 9.3](#prp-cost-triangle), lần lượt đặt $q=2$ và $q=n$. Xác định bậc của số lần tính hạt nhân và nêu rõ giả thiết về việc dùng lại kết quả.

**Bài 5.** Hai phương pháp có chi phí $W_A(n)=n$, $W_B(n)=n^2$ và cận sai số $1/n$, $1/n^2$ tương ứng. Với $0<\delta<1$, chọn số nút nhỏ nhất được mỗi cận bảo đảm. So sánh chi phí tại hai lưới và nêu điều chưa thể suy ra về sai số thực tế.

<details>
<summary>Gợi ý và lời giải bài 1–2</summary>

**Bài 1.** Chia cho $n>0$ rồi cho $n\to\infty$,

$
\frac{T(2n)}{T(n)}=\frac{12n^2+10n}{3n^2+5n}=\frac{12+10/n}{3+5/n}\longrightarrow4.
$

Trong khi đó $T(n)=n$ cũng thỏa $O(n^2)$ nhưng tỉ số luôn bằng 2.

**Bài 2.** Đặt $r=a/(b\varepsilon)$. Ta cần $n>r$ hoặc $n\ge r$. Ngưỡng lần lượt là $\lfloor r\rfloor+1$ và $\lceil r\rceil$. Với mỗi ngưỡng, thử lại số nguyên liền trước nếu nó dương. Hai đáp án khác nhau đúng khi $r$ là số nguyên.

</details>

<details>
<summary>Gợi ý và lời giải bài 3–5</summary>

**Bài 3.** Đặt $g(n)=n^2$, $f(n)=(2+(-1)^n)n^2$. Do $g\le f\le3g$ nên hai hàm cùng bậc. Tỉ số bằng 1 ở chỉ số lẻ và 3 ở chỉ số chẵn nên không có giới hạn.

**Bài 4.** Nếu mỗi vị trí dùng riêng $q^2$ giá trị, hai số đếm lần lượt là $2n(n+1)=\Theta(n^2)$ và $n^3(n+1)/2=\Theta(n^4)$. Nếu dùng lại các điểm, cần đếm các cặp thực sự được tính.

**Bài 5.** Đảo các bất đẳng thức dương,

$
n_A=\lceil1/\delta\rceil,\qquad n_B=\lceil1/\sqrt{\delta}\rceil.
$

Với $x\ge1$, $x\le\lceil x\rceil<2x$. Do đó

$
\delta^{-1}\le W_A(n_A)<2\delta^{-1},\qquad
\delta^{-1}\le W_B(n_B)<4\delta^{-1}.
$

Cả hai chi phí đều là $\Theta(\delta^{-1})$. Ví dụ $\delta=0{,}01$ cho $n_A=100$, $n_B=10$ và cùng chi phí 100. Đây là lưới nhỏ nhất **theo cận đã cho**. Lưới thưa hơn có thể đã đạt yêu cầu trong thực tế.

</details>

<a id="van-dap-19"></a>

### Vấn đáp 1.9–1.11 · So sánh công bằng

**Diễn giải bằng lời.** Với cùng một đơn vị đếm, $T_A/T_B\to0$ nghĩa là chọn trước bất kỳ tỉ lệ dương nào thì từ một kích thước đủ lớn, chi phí A nhỏ hơn tỉ lệ ấy nhân với chi phí B. Trong ví dụ $T_A=1000n$, bản thân $T_A$ vẫn tăng vô hạn. Để kết luận về thời gian chạy, cần đo trên cùng điều kiện và cùng yêu cầu đầu ra.

**Chọn phương pháp.** A tốn $10^4$ phép toán với sai số $10^{-2}$. B tốn $10^6$ phép toán với sai số $10^{-8}$. Nếu dung sai là $10^{-6}$, chỉ cấu hình B đang đạt yêu cầu. Ta chưa biết chi phí của A khi làm mịn đủ. Hãy thử thay sai số bằng một công thức biết chính xác.

| Phương pháp | Chi phí | Sai số đúng | $m$ nhỏ nhất để sai số $\le10^{-6}$ | Chi phí tại đó |
|---|---:|---:|---:|---:|
| A | $m$ | $1/m$ | $10^6$ | $10^6$ |
| B | $m^2$ | $1/m^2$ | $10^3$ | $10^6$ |

Thật vậy, $1/m\le10^{-6}\iff m\ge10^6$ và $1/m^2\le10^{-6}\iff m\ge10^3$ với $m>0$. A cần đầu vào lớn hơn nhưng cùng số phép toán với B ở hai kích thước tối thiểu. Nếu thay sai số đúng bằng cận trên như bài 5, ta chỉ tìm được ngưỡng bảo đảm theo cận. Xem [ba cách đặt thí nghiệm](10-research.md#ba-cach-so-sanh) và [cách kiểm tra bậc hội tụ](03-approximation.md#bac-toi-uu).

<a id="buoi-9-2"></a>

## Đếm phép toán

<a id="prp-cost"></a>

**Mệnh đề 9.4 · Chi phí với ma trận tam giác đặc ở phần dưới**

Giả sử lưới đều, quy tắc Gauss đã có và mỗi đánh giá vô hướng tốn chi phí bị chặn. Lập đủ $K$ theo từng cặp giá rồi giải hệ cần $O(n^2q^2)$ phép tính. Riêng thế tiến theo từng hàng cần $n(n-1)/2$ tích với các ẩn cũ và $n$ phép chia.

**Chứng minh.**

Mỗi nón có tối đa hai sườn. Với $q$ điểm trên mỗi sườn, tổng số giá trị nguồn và hạt nhân cần tính riêng theo từng hệ số thỏa

$
N_g\le\sum_{i=1}^n2q=2nq,\qquad
N_k\le\sum_{i,j=1}^n(2q)(2q)=4n^2q^2.
$

Mỗi số hạng cần số phép nhân và cộng bị chặn độc lập với $n,q$. Lập $M_h=K\odot P^T$ cần tối đa $n^2$ tích. Thế tiến theo công thức đầy đủ cho từng hàng,

$
\begin{aligned}
U_i&=\frac{G_i-\sum_{j=1}^{i-1}(B_h)_{ij}U_j}{(B_h)_{ii}},\\
N_{\text{nhân}}&=\sum_{i=1}^n(i-1)=\tfrac12\sum_{i=1}^n[(i-1)+(n-i)]=\tfrac12 n(n-1),\\
N_{\text{chia}}&=\sum_{i=1}^n1=n.
\end{aligned}
$

Vậy tổng chi phí là $O(nq+n^2q^2+n^2)=O(n^2q^2)$ với $q\ge1$. Khi $q$ cố định, lưu ma trận đầy đủ cần $O(n^2)$ số. Có thể bỏ phép chia đầu vì $(B_h)_{11}=1$.

$\square$

<a id="exm-cost"></a>

**Ví dụ 9.1 · Giá của một lần tăng độ phân giải**

Lấy $n=51,q=3$. Tính lại riêng mọi cặp cần tối đa $4\cdot51^2\cdot9=93\,636$ giá trị nhân. Tái sử dụng các điểm trên 50 ô cho $(50\cdot3)^2=22\,500$. Thế tiến dùng $51\cdot50/2=1\,275$ tích. Khi chia đôi bước, $n$ thành 101 và số giá trị đã chia sẻ tăng đúng bốn lần.

**Thử trên hình.** Giữ $q=3$ và thử hai lưới trên. Bảng điều khiển cho cận khi tính riêng nên hãy tự tính thêm chi phí khi chia sẻ điểm.

**Dự đoán.** Giữ $n$ cố định và tăng $q$ từ 2 lên 4 thì số giá trị hạt nhân tăng mấy lần?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Đếm cặp điểm thay vì đếm điểm trên một trục.

## Dựng ma trận cầu phương thưa

Tách giá tại đỉnh, áp dụng Gauss trên từng sườn rồi nhân trọng số với $A_i(x)/m_i$. Nếu lấy $q=2$, hàm $f$ bậc hai nhân nón affine cho bậc ba trên mỗi sườn, nên đúng cả ở biên. Trái lại, một hình thang nối hai chân nón cho tích phân 0 ngay cả khi $f=1$.

Ở biên trái $h=1/2$, hai điểm là $(1\pm1/\sqrt3)/4$. Dùng $f=s$, số hạng chưa chuẩn hóa là $\frac14\sum x_\nu(1-2x_\nu)=1/24$. Chia $m_1=1/4$ được $1/6$, khớp phép tính tay. Hai chiều dùng mọi cặp nút và tích hai trọng số chuẩn hóa. Đây là quy tắc tích theo Fubini. Tách sai số từng trục như ở chương hai biến vì mỗi tổng chuẩn hóa có chuẩn 1.

Với $q\ge2$, trọng số chuẩn hóa trên mỗi giá tái tạo các mômen 0, 1, 2 của trung bình chính xác. Trừ Taylor bậc một của $f\in C^2$ quanh nút, hai phần dư đều không quá $h^2\|f''\|_\infty/12$ sau lấy trung bình. Vì thế sai số thành phần do cầu phương không quá $h^2\|f''\|_\infty/6$. Chặn này tránh giả định đạo hàm của nón bị chặn độc lập với $h$.

Theorem 1–2 của nguồn số 41 trong bài báo [[perfilieva2022axioms](../references.md#ref-perfilieva2022axioms), pp. 17-23] xét các thành phần đa thức bậc hai và ba trên phân hoạch mở rộng. Ở đây ta dùng Gauss–Legendre từng sườn cho thành phần vô hướng. Không cần giả sử công thức hữu hạn điểm chính xác cho mọi hàm liên tục.

<a id="def-smoothing"></a>

**Định nghĩa 9.3 · Ma trận trọng số đã chuẩn hóa**

Cho $N=n-1$, ghép $q$ điểm trên mỗi ô thành dãy $(x_r,\beta_r)$ có $Nq$ phần tử. Lập $S_{ir}=\beta_r A_i(x_r)/m_i$. Tổng hàng bằng 1 do Gauss tích phân đúng nón trên mỗi sườn. Hàng có nhiều nhất $2q$ trọng số, mỗi cột chỉ có hai. Từ công thức tích hai chiều,

$
\widetilde{\mathbf G}=S(g(x_r))_r,\qquad
\widetilde K=S\big(k(x_r,x_l)\big)_{rl}S^T.
$

<a id="prp-sparse"></a>

**Mệnh đề 9.5 · Cấu trúc và chuẩn của ma trận cầu phương**

Ma trận $S$ có kích thước $n\times Nq$, có $2Nq$ phần tử dương, tổng mỗi hàng bằng 1 và chuẩn vô cùng bằng 1.

**Chứng minh.**

Trên mỗi ô, $q$ nút Gauss đều nằm trong nội bộ nên mỗi cột có đúng hai nón dương. Có $Nq$ cột và $n$ hàng, suy ra số phần tử dương bằng $2Nq$. Vì quy tắc Gauss tích phân chính xác đa thức bậc một theo [Định lý 3.3](03-approximation.md#thm-gauss),

$
\begin{aligned}
\sum_{r=1}^{Nq}S_{ir}\\
&=\frac1{m_i}\sum_{j=1}^N\sum_{x_r\in(t_j,t_{j+1})}\beta_r A_i(x_r)\\
&=\frac1{m_i}\sum_{j=1}^N\int_{t_j}^{t_{j+1}}A_i(s)\,\mathrm ds=1,\\
\|S\|_\infty&=\max_i\sum_r|S_{ir}|=\max_i\sum_r S_{ir}=1.
\end{aligned}
$

$\square$

<a id="exm-s-matrix"></a>

**Ví dụ 9.2 · Ba bước tính trên ma trận nhỏ**

Cho $n=3,q=1$ trên đoạn đơn vị. Nút giữa hai ô là $x=(1/4,3/4)^T$. Ta có

$
S=\begin{pmatrix}1&0\\1/2&1/2\\0&1\end{pmatrix},
\quad Sx=\begin{pmatrix}1/4\\1/2\\3/4\end{pmatrix},\quad
S(xx^T)S^T=\frac1{16}\begin{pmatrix}1&2&3\\2&4&6\\3&6&9\end{pmatrix}.
$

Tích cuối là bảng cầu phương cho $k=ts$. Phần tử đầu bằng $1/16$ trong khi giá trị tích phân chuẩn hóa đúng là $1/36$. Tổng trọng số đúng chưa bảo đảm đúng mômen bậc một của thành phần.

Đánh giá một lần ở từng cặp dùng $(Nq)^2$ giá trị vô hướng của $k$. Nyström–hình thang chỉ cần $n(n+1)/2$ giá trị nếu tính cả đường chéo và hàng đầu. Tỉ số $2q^2(n-1)^2/[n(n+1)]\to2q^2$. Khác biệt với $4q^2$ cặp riêng mỗi phần tử đến từ tái sử dụng giá trị. `components_2d` tính theo khối để tiết kiệm bộ nhớ. Một lời gọi NumPy có thể trả về hàng nghìn giá trị.

![H9.1 · Ma trận S có ít phần tử khác 0 trong mỗi hàng, trong khi tích hai phía cho một bảng đặc.](../assets/figs/ch09_fig01_quadrature_matrix.png)

![H9.2 · Khi q cố định, số cặp tính nhân tăng bậc hai. Thời gian thực đo còn phụ thuộc cách chia khối và phần cứng.](../assets/figs/ch09_fig02_cost_scaling.svg)

## Từ sai số cầu phương tới nghiệm

<a id="thm-perturb"></a>

**Định lý 9.1 · Truyền nhiễu từ dữ liệu vào nghiệm**

Giả sử $B_h\mathbf U_h=\mathbf G$ và $B_h$ khả nghịch.
Nếu $(B_h+\delta B)\widehat{\mathbf U}=\mathbf G+\delta\mathbf G$ và $C=\|B_h^{-1}\|_\infty$, $C\|\delta B\|_\infty<1$, ta có

$
\|\widehat{\mathbf U}-\mathbf U_h\|_\infty
\le \frac{C(\|\delta\mathbf G\|_\infty+\|\delta B\|_\infty\|\mathbf U_h\|_\infty)}
{1-C\|\delta B\|_\infty}.
$

**Chứng minh.**

Đặt $E=B_h^{-1}\delta B$. Khi đó $\|E\|_\infty\le C\|\delta B\|_\infty<1$. Áp dụng [Bổ đề 2.3](02-functional-analysis.md#lem-inverse-noise),

$
\begin{aligned}
B_h+\delta B&=B_h(\mathrm{Id}+E),\\
(B_h+\delta B)^{-1}&=\left(\sum_{j=0}^{\infty}(-E)^j\right)B_h^{-1},\\
\|(B_h+\delta B)^{-1}\|_\infty&\le C\sum_{j=0}^{\infty}\|E\|_\infty^j\\
\le\frac{C}{1-C\|\delta B\|_\infty}.
\end{aligned}
$

Viết $\Delta U=\widehat{\mathbf U}-\mathbf U_h$. Trừ hai hệ với cùng ma trận ở vế trái,

$
\begin{aligned}
(B_h+\delta B)\Delta U\\
&=\mathbf G+\delta\mathbf G-(B_h+\delta B)\mathbf U_h\\
=\delta\mathbf G-\delta B\,\mathbf U_h,\\
\|\Delta U\|_\infty&\le\|(B_h+\delta B)^{-1}\|_\infty\\
\bigl(\|\delta\mathbf G\|_\infty+\|\delta B\|_\infty\|\mathbf U_h\|_\infty\bigr).
\end{aligned}
$

Thế cận nghịch đảo từ trên vào dòng cuối.

$\square$

**Thử trên hình.** Xét hệ vô hướng $BU=1$. Trục ngang nhân đồng thời cả hai nhiễu với hệ số chạy từ 0 đến 1. Thay dấu $\delta B$ rồi theo dõi khoảng cách giữa cận và sai số thật.

**Dự đoán.** Với cùng nhiễu ở mẫu, giảm $B$ thì thương nhạy hơn hay kém đi?

*Mô phỏng tương tác có trong bản Quarto.*

**Giải thích.** Quy đồng hai thương và tìm các thừa số ở mẫu.

<a id="exm-perturb"></a>

**Ví dụ 9.3 · Một ước lượng trước khi giải lại**

Cho $C=3$, $\|\mathbf U_h\|_\infty\le2$, $\|\delta\mathbf G\|_\infty\le10^{-5}$, $\|\delta B\|_\infty\le2\cdot10^{-5}$. Điều kiện Neumann cho $6\cdot10^{-5}<1$. Thế số vào [Định lý 9.1](#thm-perturb) được cận $0{,}00015/0{,}99994<0{,}000151$. Nếu phần dư giải hệ mới thêm $10^{-6}$ thì cộng lượng đó vào cận nhiễu vế phải trước khi tính.

Chuẩn ma trận cảm sinh bằng tổng trị tuyệt đối lớn nhất theo hàng, vì tam giác cho cận trên và vectơ dấu của hàng lớn nhất cho dấu bằng. Bởi vậy $\|\delta B\|_\infty\le|\lambda|\ell\max_{ij}|\delta K_{ij}|$. Sai số làm tròn khi giải có thể đo thêm qua phần dư của hệ đã làm tròn, cộng nó vào nhiễu vế phải. Cuối cùng cộng sai số rời rạc $\|u-u_h\|_\infty$. Phần dư máy nhỏ không đo được sai số mô hình.

Với $C^2$, $q=2$ đã tích phân đúng các tích của nón với phần affine của dữ liệu trên mỗi sườn. Sai số thành phần $O(h^2)$ theo Chương 4, và theo hai lượt áp dụng cho $K$ vì các tổng chuẩn hóa dương. Từ [Định lý 8.1](08-convergence.md#thm-stability), $\|\mathbf U_h\|\le C_B\|g\|_\infty$, nên chặn nhiễu vừa nêu cho sai số nghiệm do cầu phương $O(h^2)$. Ở $q=1$ phải tính riêng hai đầu.

![H9.3 · Với P3, tăng số điểm Gauss tới một mức nhất định hầu như không làm giảm tiếp sai số nghiệm.](../assets/figs/ch09_fig03_quadrature_points.svg)

## Khi nào nên dừng làm mịn?

Xét số thực độ chính xác máy $\epsilon$. Đại lượng $\epsilon\|B_h^{-1}\|\|\mathbf G\|$ gợi ý một thang nhiễu nếu vế phải chịu nhiễu cỡ $\epsilon\|\mathbf G\|$. Nó không phải cận dưới tất định. Hệ có vế phải 0 và đường chéo khác 0 có thể giải đúng trong số học máy. Khi so hai độ chính xác, giữ cùng cách đo và phân biệt làm tròn khi lập hệ với làm tròn khi thế tiến.

<a id="def-backward"></a>

**Định nghĩa 9.4 · Phần dư và sai số tương đối**

Gọi $\widehat U$ là vectơ tính được, $r=G-B\widehat U$ là phần dư và $U=B^{-1}G$. Sai số tiến tuyệt đối là $\|U-\widehat U\|$. Nếu $G\ne0$ thì sai số lùi tương đối khi chỉ cho phép thay vế phải là $\|r\|/\|G\|$ vì $B\widehat U=G-r$.

<a id="prp-condition"></a>

**Mệnh đề 9.6 · Vai trò của số điều kiện**

Đặt $\kappa_\infty(B)=\|B\|_\infty\|B^{-1}\|_\infty$. Với $G\ne0$,

$
\frac{\|U-\widehat U\|}{\|U\|}\le\kappa_\infty(B)\frac{\|r\|}{\|G\|}.
$

**Chứng minh.**

Từ $BU=G\ne0$ suy ra $\|U\|_\infty>0$. Hai đẳng thức $U-\widehat U=B^{-1}r$ và $G=BU$ cho

$
\begin{aligned}
\|U-\widehat U\|_\infty&\le\|B^{-1}\|_\infty\|r\|_\infty,\qquad\\
\frac1{\|U\|_\infty}\le\frac{\|B\|_\infty}{\|G\|_\infty},\\
\frac{\|U-\widehat U\|_\infty}{\|U\|_\infty}\\
&\le\|B^{-1}\|_\infty\|B\|_\infty\frac{\|r\|_\infty}{\|G\|_\infty}.
\end{aligned}
$

$\square$

![H9.4 · Thế tiến cho P1 bằng số đơn và số kép trên dữ liệu tính trước. Đường ngang chỉ độ chính xác máy của từng kiểu.](../assets/figs/ch09_fig04_roundoff.svg)

<a id="thuc-hanh-chi-phi"></a>

## Thực hành lập trình với ftlib

Mở cửa sổ lệnh trong dự án nguồn. Dùng `python -m pip install -r requirements.txt` khi cần dựng môi trường, rồi `python -m pytest code/tests -q`. Để chạy từng dòng sau, mở Python từ thư mục `code`. Dấu `=` gán giá trị, `**` là lũy thừa. Thụt đầu dòng xác định các lệnh thuộc cùng hàm hoặc vòng lặp.

```python
import numpy as np
n = 3
h = 1/(n-1)
t = np.linspace(0, 1, n)

def A(x, center):
    return np.maximum(0, 1 - np.abs(x-center)/h)

for i in range(n):
    print(i+1, A(t, t[i]))
```

`t` là mảng $[0,1/2,1]$. Chỉ số máy bắt đầu ở 0. Vòng lặp in ba hàng của ma trận đơn vị. Hãy tính tay hàng hai trước khi chạy. Tiếp tục trong cùng phiên.

```python
from ftlib import REGISTRY, smoothing, P_closed, solve_ft
x, S = smoothing(t, 2)
G = S @ x
P = P_closed(n, h)
t, U = solve_ft(REGISTRY["P4"], n, 2)
assert np.allclose(G, [1/6, 1/2, 5/6])
assert np.allclose(U, [1/6, 13/18, 89/54])
```

Dấu `@` nhân ma trận. `P.T` là chuyển vị. Với `K` là mảng NumPy, `K * P.T` nhân từng phần tử. Trong `forward_substitution`, `L[i,:i] @ x[:i]` nhân hàng đang xét với các ẩn đã biết. Số thứ tự bắt đầu từ 0. Hãy thử thay riêng đối số số nút trong `solve_ft` bằng 21 sau khi kiểm tra ba nút.

```python
import matplotlib.pyplot as plt
s = np.linspace(0, 1, 129)
uh = np.interp(s, t, U)
err = np.abs(np.expm1(s)-uh)
print(err.max(), err[0])
plt.plot(s, np.expm1(s), label="Nghiệm đúng")
plt.plot(t, U, "o--", label="Tái tạo")
plt.xlabel("t")
plt.ylabel("u(t)")
plt.legend()
plt.show()
```

**Tự kiểm tra chương trình.** Ba kiểm tra tách ba loại lỗi. Dùng $S\mathbf1=\mathbf1$ để tìm lỗi chuẩn hóa. Dùng $P^T\mathbf1=(t_i-a)_i$ để phát hiện đảo chỉ số. Cuối cùng thay $U$ vào hệ rồi so với hàm chính xác trên một lưới khác. Nếu phần dư máy nhỏ mà sai số hàm lớn, kiểm tra việc lập $G,K$ và quy ước biên trước khi thay bộ giải.

|Mô-đun|Đường đi của dữ liệu|
|---|---|
|`grid`, `basis`|`make_grid` trả nút và bước. `hat_matrix` đánh giá các hàm sinh.|
|`quad`|`gauss_legendre` trả quy tắc chuẩn. `composite_nodes` ghép các ô. `trapezoid_weights` dựng $W$. `extend` thác triển ba điểm.|
|`ftransform`|`components_1d` và `components_2d` tính các trung bình qua `smoothing`. `reconstruct` nối các hệ số. `inverse` thực hiện cả hai bước. `moments` và `fh_rh_matrix` là công thức đối chiếu.|
|`problems`|`Problem` lưu dữ liệu. `manufactured` tạo nguồn bằng `integral`. `REGISTRY` chứa P1–P8.|
|`volterra`|`P_closed` và `P_quad` dựng P hai cách. `operator_matrix` nhân Hadamard. `system` lập hệ. `solve_ft` và `solve_trapezoid` dùng thế tiến. `picard` dùng lặp hình thang.|
|`errors`|`node_errors`, `sup_error` và `l1_error` đo sai số. `observed_order` lấy log tỉ số.|
|`cost`|`count_calls_ft` và `count_calls_trap` đếm giá trị, `time_it` lấy trung vị.|

### Tái lập phép so sánh trên P4

Trở về **thư mục gốc của dự án** rồi chạy lệnh sau trong cửa sổ lệnh.

~~~bash
python code/compare_tolerance.py
~~~

Tệp kết quả chứa hai dòng cho mỗi $N=2^j$, $1\le j\le8$. Trong hàm **measurements**, tìm biến điều khiển số điểm Gauss và biến điều khiển số đoạn con để đo sai số. Dự đoán cột nào thay đổi nếu tăng riêng số đoạn con. Dùng [bảng ở Chương 10](10-research.md#cung-dung-sai) để kiểm tra.

## Bài tập cuối chương

### Củng cố và đọc bài báo

1. Đếm số tích trong thế tiến khi $n=101$. Nếu $q$ tăng gấp đôi và $n$ cố định, cận số lần gọi hạt nhân tăng thế nào?
2. Lấy $q=1$ thay vì 2 trong ví dụ biên. Tính lại $G_1$. Chỉ ra mômen bị sai.

3. Đọc Mục 6.2 [[perfilieva2024volterra](../references.md#ref-perfilieva2024volterra), p. 17]. Ghi giả thiết để kết luận $O(n^2)$, dự đoán khi tăng cả $n,q$. Chạy bộ kiểm thử (trong gói thực hành) và giải thích vì sao cần so với nghiệm đúng lẫn nghiệm giải hệ trực tiếp.
4. Dựng $S$ cho $n=4,q=1$ trên đoạn đơn vị.

5. Tính số phần tử khác 0 của $S$ khi $n=101,q=4$.
6. Nếu đã tính đủ $K$, cần lưu bao nhiêu phần tử của tam giác dưới khi $n=101$?

7. Đếm số cặp điểm khi chỉ tích phân các khối ô cần cho $K_{ij},i\ge j$, có tái sử dụng.
8. **Tự dẫn xuất.** Tính tỉ số chi phí tính nhân cả hình vuông và lấy mẫu tam giác dưới khi $n$ lớn.

9. Ước lượng $q$ để tích phân riêng $e^x$ trên đoạn đơn vị với $h=0{,}1$ sai dưới $10^{-8}$ theo T6.
10. Nếu $q$ tăng như $\sqrt n$, số lần tính nhân tăng theo bậc nào?

11. Với $C=2$, $\|\delta B\|=0{,}1$, $\|\delta G\|=0{,}01$, $\|U\|=1$, tìm cận nhiễu.
12. Vì sao tăng $q$ mà sai số có thể dừng giảm?

[Đối chiếu bài 1–12](../appendices/solutions.md#chi-phi)

<a id="luyen-09"></a>

### Cầu phương và chi phí thực tế

13. **Từng sườn và toàn giá.** Trên $[0,1]$ với ba nút, tính $F_2[t^2]$ bằng Gauss một điểm mỗi sườn, hai điểm mỗi sườn và tích phân đúng.
14. **Bộ nhớ.** Với $N=1000,q=4$, cần bao nhiêu byte để lưu bảng nhân trên mọi cặp Gauss dưới dạng số thực 64 bit? Nếu mỗi khối có 100 hàng thì sao?
15. **Từ sai số thành phần đến nghiệm.** Biết $\max|\delta K_{ij}|\le10^{-5}$, $\ell=2$, $|\lambda|=3$, $C=4$, $\|U\|_\infty\le2$ và nguồn không đổi. Tìm cận sai số do cầu phương.
16. **Sửa lỗi chỉ số.** Một chương trình dùng $K\odot P$ thay cho $K\odot P^T$. Hãy thiết kế phép thử không cần nghiệm đúng.
17. **Chọn mức dung sai.** Nếu cận sai số rời rạc là $2h^2$, cận sai số cầu phương $3h^3$ và sai số số học $10^{-7}$, thử $N=100,200$ trên đoạn đơn vị với mục tiêu $10^{-4}$.

[Đối chiếu bài 13–17](../appendices/solutions.md#loi-09)
