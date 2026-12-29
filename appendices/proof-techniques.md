# Phụ lục A · Kỹ thuật chứng minh

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/appendices/proof-techniques.md) · [Nguồn](../references.md)

Hãy chọn kỹ thuật theo kết luận cần đạt. Một phản ví dụ về tốc độ đòi một cận dưới, còn chứng minh hội tụ thường cần một cận trên tiến về 0. Các ví dụ dưới đây dùng ký hiệu trong [bảng tra](notation.md).

## Trực tiếp và phản ví dụ

Để chứng minh $P\Rightarrow Q$, giả sử $P$ rồi suy ra $Q$ bằng các bước bảo toàn chiều kéo theo. Để bác bỏ, tìm trường hợp thỏa toàn bộ $P$ mà $Q$ sai. Với $O(h^2)$, chỉ một lưới có sai số lớn chưa đủ. Cần cho tỉ số với $h^2$ không bị chặn dọc một dãy $h\downarrow0$. Trong Lemma 1, $f=t$ và $t=h/2$ cho $1/(6h)$. Đừng thay đổi $f$ theo $h$ nếu phát biểu chỉ xét từng $f$ cố định.

## Quy nạp

Xác định mệnh đề $P(m)$ với đủ biến tự do, chứng minh trường hợp đầu, dùng $P(m)$ cho mọi đối số cần thiết rồi suy $P(m+1)$. Ở [Định lý 6.1](../chapters/06-volterra.md#thm-volterra), giữ $(s-a)^m$ đến khi tích phân. Nếu chặn nó sớm bằng $\ell^m$ thì mất thừa số $1/(m+1)$. Khi thế tiến, giả thiết là toàn bộ các hàng trước đã đúng.

## Phân hoạch miền

Chia tại nơi công thức thay đổi, xét cả ô đầu và cuối. Nếu mục tiêu là tích phân, cộng các phần có nội thất rời nhau. Nếu mục tiêu là chuẩn đều, lấy cận lớn nhất. Trong Lemma 4, mỗi sườn cho $h/3$ khi tích phân bình phương. Đếm hai sườn ở nút đầu sẽ nhân đôi đáp số. Đừng quên trường hợp $t_j=a$.

## Tổ hợp lồi

Khi $w_i\ge0$ và $\sum w_i=1$, ta có $|\sum w_i x_i|\le\sum w_i|x_i|\le\max_i|x_i|$. Trong Lemma 2, lấy $x_i$ là sai số hệ số tại bốn đỉnh. Nếu có trọng số âm, phải thay 1 bằng tổng trị tuyệt đối của chúng. Phép trộn biên cuối chương nghiên cứu là một ví dụ.

## Thêm bớt trung gian

Khi $x,z$ khó so sánh trực tiếp, tìm $y$ cùng không gian rồi viết $x-z=(x-y)+(y-z)$. Với (6), chèn $\Pi_h f$ để tách độ cong và độ lệch trung bình. Với (51), chèn $R_hF_hu$ để tách sai số tái tạo và sai số hệ số. Không trừ một vectơ khỏi một hàm.

## Rolle và Taylor

Rolle cần liên tục trên đoạn và khả vi trong khoảng. Muốn có đạo hàm cấp hai bằng 0, hãy tạo ba nghiệm phân biệt như trong [Định lý 3.1](../chapters/03-approximation.md#thm-interpolation). Với Taylor, chọn tâm sao cho trung bình của số hạng tuyến tính có thể tính được. Kiểm tra $f''$ có chặn chung hay không. Trong Lemma 1, sai số phần dư bậc hai không tự xóa số hạng tuyến tính tại biên.

<a id="doi-thu-tu"></a>

## Đổi thứ tự

Đưa tổng hữu hạn qua tích phân bằng tuyến tính khi từng hạng khả tích. Với tích phân kép, xác nhận khả tích tuyệt đối rồi dùng Fubini. Chẳng hạn

$
\int_a^t\int_a^x f(s)\,\mathrm d s\,\mathrm d x
=\int_a^t\int_s^t f(s)\,\mathrm d x\,\mathrm d s
=\int_a^t(t-s)f(s)\,\mathrm d s.
$

Vẽ tam giác $a\le s\le x\le t$ để đặt cận. Đây là $J$ trong Example 2 khi $a=0$. Chỉ tráo ký hiệu vi phân mà giữ nguyên cận sẽ thay miền.

## Bất đẳng thức tích phân

Nếu một thừa số bị chặn còn thừa số kia có giá nhỏ, dùng $\int|fg|\le\|f\|_\infty\|g\|_1$. Với hai hàm bình phương khả tích dùng Cauchy–Schwarz. Trong (27), nhân thêm $f$ bị chặn cho cận $h\|f\|_\infty/3$. Đừng suy cận điểm từ cận tích phân thiếu giả thiết.

## Từ cục bộ tới toàn cục

Viết số hạng thành $C_i h^p$, tìm $\sup_i C_i$ độc lập lưới. Nếu cộng trên $\ell/h$ ô thì chỉ được bậc $p-1$, trừ khi có trọng số hay triệt tiêu. Trong Theorem 2, hiệu hai tích trên một ô chứa $\theta(1-\theta)$ và hai hiệu hệ số. Đếm chúng trước khi tích phân. Tổng có trọng số $p_{ji}$ dùng $\sum_j p_{ji}=t_i-a$.

## Chuẩn toán tử và lượng từ

Với $X,Y$ định chuẩn, để chặn $\|T_h\|_{X\to Y}$, chọn $f$ bất kỳ trong quả cầu đơn vị $X$, chặn đầu ra bằng hằng chung rồi lấy supremum. Để tìm cận dưới chỉ cần một $f_h$ có chuẩn không quá 1 cho từng $h$. Trong (23), hàm tăng trên ô đầu rồi nằm ngang cho $h/12$. Dùng $\|f''\|$ trong cận chung trên $C(I)$ sẽ đổi lớp đầu vào.

## Chuỗi Neumann và giai thừa

Trên Banach, kiểm tra $\sum\|T^m\|<\infty$, nhân tổng riêng với $\mathrm{Id}-T$ rồi cho phần dư tiến về 0. Với $T=\lambda V_k$, mỗi lần tích phân thêm một biến sắp thứ tự nên thể tích miền lặp bằng $(t-a)^m/m!$. Điều kiện $\|T\|<1$ chỉ là một cách đủ để kiểm tra tổng.

## Grönwall liên tục và rời rạc

Khi hệ số tích lũy không âm, thay đại lượng chưa biết bằng vế phải lớn hơn. Nếu $z\le A+B\int z$, đạo hàm vế phải cho bất đẳng thức vi phân. Nếu $x_i\le A+c\sum_{j<i}x_j$, hiệu hai vế phải liên tiếp cho thừa số $1+c$. Để có chặn đều như [Định lý 8.1](../chapters/08-convergence.md#thm-stability), kiểm tra $c(n-1)$ bị chặn. Hạng chứa chính $x_i$ phải chuyển vế trước.

## Phần dư và nhiễu

Đặt một vectơ so sánh $\mathbf z$ vào hệ, lấy $\mathbf r=B\mathbf z-\mathbf G$. Khi $B$ khả nghịch, $\mathbf U-\mathbf z=-B^{-1}\mathbf r$. Trong (46), chọn $F_hu$ để chứng minh hội tụ và chọn mẫu nút để tìm số hạng đầu. Đừng dùng phần dư tính từ chính nghiệm số thay cho phần dư của vectơ đúng.

## Tiệm cận và đếm phép toán

Nêu biến tiến tới giới hạn và đại lượng giữ cố định. Với $n=1+\ell/h$, $n^2$ cùng cấp $h^{-2}$ khi $\ell$ cố định. Tại S5 đếm số tích theo hàng, tại S2 nhân số thành phần với số nút trên mỗi giá. Nếu thay $q$ đổi theo $n$, kết luận bậc hai ở Mục 6.2 cần được tính lại. Đồng hồ đo thời gian chỉ minh họa chi phí trên một môi trường.
